__d(
  "WAWebGroupRootKeyRecoveryTelemetry",
  [
    "GroupRootKeyRecoveryFalcoEvent",
    "WALogger",
    "WAPromiseQueue",
    "WATimeUtils",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
    "WAWebGroupRootKeyTelemetryWakeup",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["recoveryCheckpointCount"],
      s = [
        "recoveryAcknowledgedTs",
        "recoveryCheckpointCount",
        "recoveryTrigger",
      ],
      u,
      c,
      d = [
        [5 * (c = o("WATimeUtils")).MINUTE_MILLISECONDS, "5_min"],
        [30 * c.MINUTE_MILLISECONDS, "30_min"],
        [2 * c.HOUR_MILLISECONDS, "2_hr"],
        [c.DAY_MILLISECONDS, "24_hr"],
      ],
      m = [
        [10 * 1e3, "lt10_s"],
        [c.MINUTE_MILLISECONDS, "10_59_s"],
        [5 * c.MINUTE_MILLISECONDS, "1_4_min"],
        [30 * c.MINUTE_MILLISECONDS, "5_29_min"],
        [2 * c.HOUR_MILLISECONDS, "30_119_min"],
        [c.DAY_MILLISECONDS, "2_23_hr"],
        [c.WEEK_MILLISECONDS, "1_6_day"],
      ],
      p = ["zero", "one", "two"],
      _ = 10 * c.MINUTE_MILLISECONDS,
      f = 2 * c.WEEK_MILLISECONDS,
      g = {
        recoveryKeyId: null,
        recoveryTrigger: null,
        recoveryStartedTs: null,
        recoveryRequestCount: null,
        recoveryAcknowledgedTs: null,
        recoveryCheckpointCount: null,
      },
      h = "closed:",
      y = { changes: g, rows: [], trigger: "unknown" },
      C = new (o("WAPromiseQueue").PromiseQueueMap)(),
      b = new Map();
    function v(e, t, n, r, a) {
      return (
        r === void 0 && (r = Date.now()),
        a === void 0 && (a = !1),
        M(e, r, async function (i, l) {
          var s,
            u,
            c = a
              ? Math.max(
                  t,
                  (s = i == null ? void 0 : i.serverKeyId) != null ? s : t,
                )
              : t,
            d =
              n === "decryption"
                ? (await o("WAWebGroupRootKeyStore").getGroupRootKeyStoredTs(
                    e,
                    c,
                  )) != null
                : await j(e, c);
          if (
            d ||
            (l != null && !S(l, i, c)) ||
            (await o(
              "WAWebGroupRootKeyCompanionRestriction",
            ).isGroupRestrictedForCompanions(e))
          )
            return null;
          var m = (u = z(i, c)) != null ? u : n;
          return {
            changes: {
              recoveryKeyId: c,
              recoveryTrigger: m,
              recoveryStartedTs: r,
              recoveryRequestCount: 0,
              recoveryAcknowledgedTs: null,
              recoveryCheckpointCount: 0,
            },
            rows: [{ state: "started" }],
            trigger: m,
          };
        })
      );
    }
    function S(e, t, n) {
      return e.keyId < n && (t == null ? void 0 : t.serverKeyId) === n;
    }
    function R(e, t) {
      return M(e, null, function (e, n) {
        return n != null || X(e)
          ? null
          : {
              changes: { recoveryKeyId: t, recoveryTrigger: "companion_setup" },
              rows: [],
              trigger: "companion_setup",
            };
      });
    }
    function L(e, t, n, r) {
      (n === void 0 && (n = Date.now()),
        b.set(e.toString(), { keyId: t, sentTs: n, neededKeyId: r }));
    }
    function E(e, t, n, r, a) {
      r === void 0 && (r = Date.now());
      var i = e.toString(),
        l = function () {
          var e;
          ((e = b.get(i)) == null ? void 0 : e.keyId) === t && b.delete(i);
        };
      return o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled()
        ? M(e, null, function (e, o) {
            var s = b.get(i);
            if ((l(), n == null || o == null || !I(o, t, s))) return null;
            if (!n)
              return {
                changes: { recoveryRequestCount: o.requestCount + 1 },
                rows: [],
                trigger: o.trigger,
              };
            var u = J(o, r),
              c = o.acknowledgedTs == null;
            return {
              changes: babelHelpers.extends(
                { recoveryRequestCount: o.requestCount + 1 },
                c ? { recoveryAcknowledgedTs: r } : {},
                { recoveryCheckpointCount: u.checkpoints },
              ),
              rows: c
                ? [].concat(u.rows, [
                    k(t, e == null ? void 0 : e.serverKeyId, a),
                  ])
                : u.rows,
              trigger: o.trigger,
            };
          })
        : (l(), Promise.resolve());
    }
    function k(e, t, n) {
      return {
        state: "request_acknowledged",
        key_relation: (function (t) {
          if (t != null) {
            var n = t;
            return e < n ? "older" : "current";
          }
        })(t),
        recipient_count: n != null && n > 0 ? String(n) : void 0,
      };
    }
    function I(e, t, n) {
      return (
        e.keyId === t ||
        (e.trigger === "decryption" &&
          n != null &&
          n.keyId === t &&
          n.sentTs >= e.startedTs &&
          n.neededKeyId === e.keyId)
      );
    }
    function T(e, t, n) {
      n === void 0 && (n = Date.now());
      var r = b.get(e.toString());
      return r != null && r.keyId === t && n - r.sentTs < _;
    }
    function D(e, t, n) {
      return (
        n === void 0 && (n = Date.now()),
        M(e, null, async function (r, o) {
          if (o == null)
            return (r == null ? void 0 : r.recoveryTrigger) != null ? y : null;
          if (t < o.keyId) return null;
          var a =
            o.trigger !== "decryption" ||
            t === o.keyId ||
            (await K(e, o)) != null;
          return a ? H(e, o, n) : V(o, n);
        })
      );
    }
    function x(e, t, n) {
      return (
        n === void 0 && (n = Date.now()),
        M(e, null, function (e, r) {
          return r != null
            ? t >= r.keyId
              ? V(r, n)
              : null
            : (e == null ? void 0 : e.recoveryTrigger) != null
              ? y
              : null;
        })
      );
    }
    function $(e, t, n) {
      return o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled()
        ? C.enqueue(e.toString(), async function () {
            var r = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
              a = Q(r);
            if (!(a == null || !t())) {
              var i = await te(e, n != null ? n : void 0);
              i != null &&
                o(
                  "WAWebGroupRootKeyTelemetry",
                ).isGroupRootKeyTelemetryEnabled() &&
                (await o(
                  "WAWebGroupRootKeyStore",
                ).updateExistingGroupRootKeyState(e, g, t)) &&
                ne(
                  e,
                  a.trigger,
                  [].concat(O(r), [
                    { state: "stopped", stop_reason: "not_participant" },
                  ]),
                  i,
                );
            }
          })
        : Promise.resolve();
    }
    function P(e, t) {
      return M(e, null, function (e, n) {
        var r;
        return n != null && n.keyId !== t
          ? null
          : {
              changes: n == null ? {} : g,
              rows: [
                {
                  state: "stopped",
                  stop_reason: "all_admins_unanswered",
                  key_relation: "older",
                },
              ],
              trigger:
                (r = n == null ? void 0 : n.trigger) != null ? r : "decryption",
            };
      });
    }
    function N(e, t) {
      t === void 0 && (t = Date.now());
      var n = o("WAWebGroupRootKeyTelemetryWakeup").startTelemetryClock(t);
      return w(e, t, async function (t, r) {
        if (r == null) return null;
        var a = await K(e, r);
        if (a != null) return H(e, r, Math.max(r.startedTs, Math.min(a, n())));
        if (
          await o(
            "WAWebGroupRootKeyCompanionRestriction",
          ).isGroupRestrictedForCompanions(e)
        )
          return {
            changes: g,
            requiresRows: !0,
            rows: [{ state: "stopped", stop_reason: "companion_restricted" }],
            trigger: r.trigger,
          };
        var i = n();
        if (i - r.startedTs >= f) return V(r, i);
        var l = J(r, i);
        return l.rows.length === 0
          ? null
          : {
              changes: { recoveryCheckpointCount: l.checkpoints },
              rows: l.rows,
              trigger: r.trigger,
            };
      });
    }
    function M(e, t, n) {
      return w(e, t, n).then(function () {});
    }
    function w(e, t, n) {
      if (!o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled())
        return Promise.resolve(!0);
      var a =
        t != null
          ? o("WAWebGroupRootKeyTelemetryWakeup").startTelemetryClock(t)
          : null;
      return C.enqueue(e.toString(), async function () {
        var t,
          r = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
          i = await n(r, Q(r)),
          l = O(r),
          s = [].concat(l, (t = i == null ? void 0 : i.rows) != null ? t : []),
          u = s.length > 0 ? await te(e) : null;
        if (s.length > 0 && u == null) {
          var c,
            d = A(r, i),
            m = (c = a == null ? void 0 : a()) != null ? c : Date.now();
          if (d != null && m - d >= o("WATimeUtils").WEEK_MILLISECONDS)
            return (await F(e, d), !0);
          var p = i != null ? q(i, r) : null;
          return (
            p != null &&
              (await o(
                "WAWebGroupRootKeyStore",
              ).updateExistingGroupRootKeyState(e, p)),
            o(
              "WAWebGroupRootKeyTelemetryWakeup",
            ).wakeGroupRootKeyTelemetryForRetry(),
            !1
          );
        }
        if (i == null && l.length === 0) return (a != null && G(Q(r), a()), !0);
        var _ = B(r, i);
        if (
          !(await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
            e,
            _,
          ))
        )
          return !0;
        if (u != null) {
          var f, g;
          (ne(e, Y(r), l, u),
            ne(
              e,
              (f = i == null ? void 0 : i.trigger) != null ? f : Y(r),
              (g = i == null ? void 0 : i.rows) != null ? g : [],
              u,
            ));
        }
        return (a != null && G(Q(babelHelpers.extends({}, r, _)), a()), !0);
      }).then(
        function (e) {
          return e;
        },
        function (e) {
          return (
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to record a recovery episode",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-recovery-telemetry-failed", {
                sampling: 0.01,
              }),
            !1
          );
        },
      );
    }
    function A(e, t) {
      var n;
      return (n = t == null ? void 0 : t.changes.recoveryStartedTs) != null
        ? n
        : e == null
          ? void 0
          : e.recoveryStartedTs;
    }
    async function F(e, t) {
      var n;
      ((n = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e)) == null
        ? void 0
        : n.recoveryStartedTs) === t &&
        (await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
          e,
          g,
        ));
    }
    function O(e) {
      var t;
      return (e == null ? void 0 : e.recoveryStartedTs) == null
        ? []
        : [].concat(
            e.recoveryCheckpointCount == null ? [{ state: "started" }] : [],
            ((t = e.recoveryAcknowledgedTs) != null ? t : 0) < 0
              ? [{ state: "request_acknowledged" }]
              : [],
          );
    }
    function B(e, t) {
      return X(e)
        ? t != null && t.changes.recoveryKeyId != null
          ? t.changes
          : g
        : babelHelpers.extends({}, W(e), t == null ? void 0 : t.changes);
    }
    function W(e) {
      var t,
        n = e == null ? void 0 : e.recoveryAcknowledgedTs;
      return (e == null ? void 0 : e.recoveryStartedTs) == null
        ? {}
        : {
            recoveryCheckpointCount:
              (t = e.recoveryCheckpointCount) != null ? t : 0,
            recoveryAcknowledgedTs: n != null ? Math.abs(n) : null,
          };
    }
    function q(t, n) {
      var r = t.changes,
        o = t.requiresRows,
        a = t.rows;
      if (o === !0) return null;
      if (r === g)
        return O(n).length > 0 ? { recoveryTrigger: "" + h + Y(n) } : g;
      var i = a.map(function (e) {
        return e.state;
      });
      if (i.includes("started"))
        return babelHelpers.extends({}, r, { recoveryCheckpointCount: null });
      var l = r.recoveryCheckpointCount,
        s = babelHelpers.objectWithoutPropertiesLoose(r, e);
      if (i.includes("request_acknowledged")) {
        var u;
        return babelHelpers.extends({}, s, {
          recoveryAcknowledgedTs: -((u = r.recoveryAcknowledgedTs) != null
            ? u
            : 0),
        });
      }
      var c = U(a.length === 0 ? r : s, n);
      return Object.keys(c).length > 0 ? c : null;
    }
    function U(e, t) {
      var n = O(t).map(function (e) {
          return e.state;
        }),
        r = e.recoveryAcknowledgedTs,
        o = e.recoveryCheckpointCount,
        a = e.recoveryTrigger,
        i = babelHelpers.objectWithoutPropertiesLoose(e, s),
        l = i;
      return (
        a !== void 0 &&
          !X(t) &&
          (l = babelHelpers.extends({}, l, { recoveryTrigger: a })),
        o !== void 0 &&
          !n.includes("started") &&
          (l = babelHelpers.extends({}, l, { recoveryCheckpointCount: o })),
        r !== void 0 &&
          !n.includes("request_acknowledged") &&
          (l = babelHelpers.extends({}, l, { recoveryAcknowledgedTs: r })),
        l
      );
    }
    function V(e, t) {
      return { changes: g, rows: J(e, t).rows, trigger: e.trigger };
    }
    function H(e, t, n) {
      var r,
        o = t.acknowledgedTs,
        a = t.startedTs,
        i = b.get(e.toString()),
        l = i != null && i.sentTs <= n && n - i.sentTs < _ && I(t, i.keyId, i),
        s = t.requestCount + (l ? 1 : 0);
      return {
        changes: g,
        requiresRows: !0,
        rows: [].concat(J(t, n).rows, [
          {
            state: "recovered",
            resolution: "existing_key",
            recovery_latency_bucket: ee(n - a),
            request_to_key_bucket: o != null ? ee(n - o) : null,
            request_attempt_bucket: (r = p[s]) != null ? r : "three_plus",
          },
        ]),
        trigger: t.trigger,
      };
    }
    function G(e, t) {
      if (e != null) {
        var n,
          r,
          a =
            (n = (r = d[e.checkpoints]) == null ? void 0 : r[0]) != null
              ? n
              : f;
        o("WAWebGroupRootKeyTelemetryWakeup").wakeGroupRootKeyTelemetryBy(
          e.startedTs + a,
          t,
        );
      }
    }
    function z(e, t) {
      return (e == null ? void 0 : e.highestVerifiedKeyId) === t
        ? "key_lost"
        : (e == null ? void 0 : e.recoveryTrigger) === "companion_setup" &&
            e.recoveryKeyId === t
          ? "companion_setup"
          : null;
    }
    async function j(e, t) {
      var n = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e);
      return n != null && n.keyId >= t;
    }
    async function K(e, t) {
      if (t.trigger === "decryption")
        return o("WAWebGroupRootKeyStore").getGroupRootKeyStoredTs(e, t.keyId);
      var n = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e);
      return n != null && n.keyId >= t.keyId
        ? o("WAWebGroupRootKeyStore").getGroupRootKeyStoredTs(e, n.keyId)
        : null;
    }
    function Q(e) {
      var t,
        n,
        r = e == null ? void 0 : e.recoveryKeyId,
        o = e == null ? void 0 : e.recoveryStartedTs;
      return r == null || o == null || X(e)
        ? null
        : {
            keyId: r,
            trigger: Y(e),
            startedTs: o,
            requestCount:
              (t = e == null ? void 0 : e.recoveryRequestCount) != null ? t : 0,
            acknowledgedTs:
              (e == null ? void 0 : e.recoveryAcknowledgedTs) != null
                ? Math.abs(e.recoveryAcknowledgedTs)
                : null,
            checkpoints:
              (n = e == null ? void 0 : e.recoveryCheckpointCount) != null
                ? n
                : 0,
          };
    }
    function X(e) {
      var t;
      return (
        (e == null || (t = e.recoveryTrigger) == null
          ? void 0
          : t.startsWith(h)) === !0
      );
    }
    function Y(e) {
      var t,
        n =
          (t = e == null ? void 0 : e.recoveryTrigger) != null ? t : "unknown";
      return X(e) ? n.slice(h.length) : n;
    }
    function J(e, t) {
      var n = t - e.startedTs,
        r = d.filter(function (e) {
          var t = e[0];
          return n >= t;
        }).length,
        o = d.slice(e.checkpoints, r).map(function (t) {
          var n = t[0],
            r = t[1];
          return {
            state: "checkpoint_reached",
            checkpoint_threshold_bucket: r,
            was_request_acknowledged: Z(e, n),
          };
        });
      return { checkpoints: Math.max(e.checkpoints, r), rows: o };
    }
    function Z(e, t) {
      var n = e.acknowledgedTs,
        r = e.startedTs;
      return n != null && n - r <= t;
    }
    function ee(e) {
      var t, n;
      return !Number.isFinite(e) || e < 0
        ? "unknown"
        : (t =
              (n = m.find(function (t) {
                var n = t[0];
                return e < n;
              })) == null
                ? void 0
                : n[1]) != null
          ? t
          : "7_day_plus";
    }
    async function te(e, t) {
      var n = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e, t);
      return n == null || !n.isMeParticipant
        ? null
        : {
            groupSizeBucket: o(
              "WAWebGroupRootKeyTelemetry",
            ).getGroupSizeBucketOf(n),
            memberRole: n.isMeAdmin ? "admin" : "member",
          };
    }
    function ne(e, t, n, a) {
      var i = a.groupSizeBucket,
        l = a.memberRole;
      o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled() &&
        n.forEach(function (n) {
          r("GroupRootKeyRecoveryFalcoEvent").log(function () {
            return babelHelpers.extends(
              {},
              o("WAWebGroupRootKeyTelemetry").getFalcoBaseFields(),
              n,
              {
                trigger: t,
                member_role: l,
                group_jid: e.toString(),
                group_size_bucket: i,
              },
            );
          });
        });
    }
    ((l.startRootKeyRecoveryEpisode = v),
      (l.noteRootKeyMissingAfterCompanionSetup = R),
      (l.noteRootKeyRequestSent = L),
      (l.noteRootKeyRequestEnded = E),
      (l.hasRootKeyRequestInFlight = T),
      (l.noteRootKeyInstalled = D),
      (l.closeRootKeyRecoveryEpisode = x),
      (l.logRootKeyRecoveryStoppedOnRemoval = $),
      (l.logPastKeyRecoveryAdminsUnanswered = P),
      (l.logDueRecoveryCheckpoints = N));
  },
  98,
);
