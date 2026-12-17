__d(
  "WAWebGroupRootKeyTelemetry",
  [
    "GroupRootKeyLifecycleFalcoEvent",
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebFalcoCanonicalAppVersion",
    "WAWebFalcoCanonicalMdId",
    "WAWebFalcoCanonicalOsVersion",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyParticipants",
    "WAWebProtobufsE2E.pb",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = {
        threw: "unknown",
        sent: "unknown",
        rateLimited: "server_rejected",
        conflict: "server_rejected",
        forbidden: "server_rejected",
        unconfirmed: "unknown",
      },
      m = [
        [10, "lt10_ms"],
        [50, "10_49_ms"],
        [200, "50_199_ms"],
        [1e3, "200_999_ms"],
        [5e3, "1_4_s"],
        [3e4, "5_29_s"],
      ],
      p = [
        [32, "lt32"],
        [64, "lt64"],
        [128, "lt128"],
        [256, "lt256"],
        [512, "lt512"],
        [1024, "lt1024"],
      ];
    function _() {
      return o("WATimeUtils").monotonicTime();
    }
    function f(e) {
      var t,
        n,
        r = o("WATimeUtils").monotonicTime() - e;
      return !Number.isFinite(r) || r < 0
        ? "unknown"
        : (t =
              (n = m.find(function (e) {
                var t = e[0];
                return r < t;
              })) == null
                ? void 0
                : n[1]) != null
          ? t
          : "30_s_plus";
    }
    async function g(t) {
      var n = await o("WAWebGroupRootKeyParticipants")
        .getGroupMembers(t)
        .catch(function (t) {
          return (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to read the group size for telemetry",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("group-root-key-telemetry-group-size-failed", {
                sampling: 0.01,
              }),
            null
          );
        });
      return n == null ? "unknown" : h(n);
    }
    function h(e) {
      var t,
        n,
        r = e.others.length + (e.isMeParticipant ? 1 : 0);
      return (t =
        (n = p.find(function (e) {
          var t = e[0];
          return r < t;
        })) == null
          ? void 0
          : n[1]) != null
        ? t
        : "gte1024";
    }
    function y() {
      return (
        o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
        o("WAWebABProps").getABPropConfigValue(
          "group_root_key_telemetry_enabled",
        )
      );
    }
    function C(e) {
      var t = e.failed,
        n = t === void 0 ? !1 : t,
        r = e.groupWid,
        o = e.reason,
        a = e.recipients,
        i = e.sent,
        l = e.startMs;
      x(
        r,
        {
          operation: "share_send",
          result: i === !0 ? "success" : "failure",
          failure_reason:
            i === !1 && !n
              ? "server_rejected"
              : T(i === !0, n, "recipient_unavailable"),
          operation_duration_bucket: f(l),
          share_reason: o,
        },
        o != null
          ? {
              accounts: a,
              toFields: function (t) {
                return { recipient_role: I(t) };
              },
            }
          : null,
      );
    }
    async function b(e, t) {
      try {
        var n;
        if (
          !y() ||
          (await o(
            "WAWebGroupRootKeyCompanionRestriction",
          ).isGroupRestrictedForCompanions(e))
        )
          return;
        var a = await o(
          "WAWebGroupRootKeyParticipants",
        ).getGroupMembersAndRoles(e, [t]);
        if (a == null || !a.members.isMeParticipant) return;
        $(e, h(a.members), {
          operation: "share_receive",
          result: "failure",
          failure_reason: "invalid_key_material",
          operation_duration_bucket: "unknown",
          share_reason: null,
          is_duplicate: null,
          sender_role: (n = a.roles[0]) != null ? n : "unknown",
        });
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to log an invalid share",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-lifecycle-log-failed", { sampling: 0.01 });
      }
    }
    function v(e, t, n) {
      var r;
      ((r = n.protocolMessage) == null ? void 0 : r.type) ===
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_SHARE &&
        S({
          failed: !0,
          groupWid: e,
          isDuplicate: !1,
          reason: null,
          sender: t,
          startMs: Number.NaN,
          stored: !1,
        });
    }
    function S(e) {
      var t = e.failed,
        n = t === void 0 ? !1 : t,
        r = e.groupWid,
        o = e.isDuplicate,
        a = e.reason,
        i = e.sender,
        l = e.startMs,
        s = e.stored;
      x(
        r,
        {
          operation: "share_receive",
          result: s ? "success" : "failure",
          failure_reason: T(s, n, "invalid_key_material"),
          operation_duration_bucket: f(l),
          share_reason: a,
          is_duplicate: s ? o : null,
        },
        {
          accounts: [i],
          toFields: function (t) {
            var e;
            return { sender_role: (e = t[0]) != null ? e : "unknown" };
          },
        },
      );
    }
    function R(e, t, n) {
      E(e, "publication", t === "accepted" ? null : d[t], n);
    }
    function L(e, t) {
      x(e, {
        operation: "server_record_check",
        result: t === "corrupt" ? "failure" : "success",
        failure_reason: t,
        operation_duration_bucket: null,
        share_reason: null,
      });
    }
    function E(e, t, n, r) {
      x(e, {
        operation: t,
        result: n == null ? "success" : "failure",
        failure_reason: n,
        operation_duration_bucket: f(r),
        share_reason: null,
      });
    }
    async function k(e, t) {
      var n,
        a = await o("WAWebGroupRootKeyParticipants")
          .getGroupMembersAndRoles(e, t)
          .catch(function (e) {
            return (
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to read participant roles for telemetry",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-root-key-telemetry-role-read-failed", {
                  sampling: 0.01,
                }),
              null
            );
          });
      return {
        groupSizeBucket: a != null ? h(a.members) : "unknown",
        roles:
          (n = a == null ? void 0 : a.roles) != null
            ? n
            : t.map(function () {
                return "unknown";
              }),
      };
    }
    function I(e) {
      var t = new Set(e);
      return t.size === 0 || t.has("unknown")
        ? "unknown"
        : t.size === 1
          ? e[0]
          : "mixed";
    }
    function T(e, t, n) {
      return e ? null : t ? "unknown" : n;
    }
    function D() {
      var e = r("WAWebFalcoCanonicalMdId")();
      return {
        app_version: r("WAWebFalcoCanonicalAppVersion")(),
        md_id: e != null ? String(e) : null,
        os_version: r("WAWebFalcoCanonicalOsVersion")(),
      };
    }
    function x(e, t, n) {
      var a;
      y() &&
        k(e, (a = n == null ? void 0 : n.accounts) != null ? a : [])
          .then(function (r) {
            var o = r.groupSizeBucket,
              a = r.roles;
            $(
              e,
              o,
              babelHelpers.extends({}, t, n == null ? void 0 : n.toFields(a)),
            );
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to log a lifecycle event",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-lifecycle-log-failed", {
                sampling: 0.01,
              });
          });
    }
    function $(e, t, n) {
      y() &&
        r("GroupRootKeyLifecycleFalcoEvent").log(function () {
          return babelHelpers.extends({}, D(), n, {
            group_jid: e.toString(),
            group_size_bucket: t,
          });
        });
    }
    ((l.startTimer = _),
      (l.getDurationBucket = f),
      (l.getGroupSizeBucket = g),
      (l.getGroupSizeBucketOf = h),
      (l.isGroupRootKeyTelemetryEnabled = y),
      (l.logShareSend = C),
      (l.logInvalidShare = b),
      (l.logKeptShareDropped = v),
      (l.logShareReceive = S),
      (l.logPublication = R),
      (l.logServerRecordCheck = L),
      (l.logKeyOperation = E),
      (l.getFalcoBaseFields = D),
      (l.logLifecycleOperation = x),
      (l.logLifecycleRow = $));
  },
  98,
);
