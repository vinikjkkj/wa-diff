__d(
  "WAWebGroupRootKeyDistribution",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebDBGroupsGroupMetadata",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyMsgSend",
    "WAWebGroupRootKeyParticipants",
    "WAWebGroupRootKeyShareEntries",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
    "WAWebLidMigrationUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSchemaParticipant",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = "200",
      d = 6,
      m = 3e4,
      p = 4,
      _ = new Set(),
      f = new Set();
    async function g(t) {
      if (
        !(
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          o("WAWebRuntimeEnvironmentUtils").isServiceWorker() ||
          f.has(t)
        )
      ) {
        f.add(t);
        try {
          await h(t);
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to retry the initial share",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-root-key-first-share-retry-failed", {
              sampling: 0.01,
            });
        } finally {
          f.delete(t);
        }
      }
    }
    async function h(e) {
      var t = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
        n = t == null ? void 0 : t.pendingFirstShare;
      if (n != null) {
        var r = Date.now(),
          a = n.startedAtMs + o("WATimeUtils").DAY_MILLISECONDS,
          i = function (n) {
            return C(e, Math.min(n, a));
          },
          l = function () {
            return o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
              e,
              { pendingFirstShare: null },
              function (e) {
                return y(e.pendingFirstShare, n);
              },
            );
          };
        if (
          r >= a ||
          n.attempts >= d ||
          ((t == null ? void 0 : t.serverKeyId) != null &&
            t.serverKeyId !== n.keyId)
        ) {
          await l();
          return;
        }
        if (r < n.nextAttemptAtMs) {
          i(n.nextAttemptAtMs);
          return;
        }
        if (!(await I())) {
          i(Date.now() + m);
          return;
        }
        var s = Date.now();
        if (s >= a) {
          await l();
          return;
        }
        var u = babelHelpers.extends({}, n, {
            attempts: n.attempts + 1,
            nextAttemptAtMs: s + m * Math.pow(p, n.attempts),
          }),
          c = await o("WAWebGroupRootKeyStore").updateExistingGroupRootKeyState(
            e,
            { pendingFirstShare: u },
            function (e) {
              var t;
              return (
                e.serverKeyId === n.keyId &&
                y(e.pendingFirstShare, n) &&
                ((t = e.pendingFirstShare) == null ? void 0 : t.attempts) ===
                  n.attempts
              );
            },
          );
        if (c) {
          var _ = await v(e, null, null, n.keyId);
          _ !== "retry" || u.attempts >= d ? await l() : i(u.nextAttemptAtMs);
        }
      }
    }
    function y(e, t) {
      return (
        (e == null ? void 0 : e.keyId) === t.keyId &&
        (e == null ? void 0 : e.startedAtMs) === t.startedAtMs
      );
    }
    function C(e, t) {
      _.has(e) ||
        (_.add(e),
        self.setTimeout(
          function () {
            (_.delete(e), g(e));
          },
          Math.max(0, t - Date.now()),
        ));
    }
    async function b(e, t, n) {
      (n === void 0 && (n = null), await v(e, t, n));
    }
    async function v(e, t, n, a) {
      if (!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
        return "retry";
      try {
        return await R(e, t, n, a);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to share the root key",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-distribution-failed", { sampling: 0.01 }),
          "retry"
        );
      }
    }
    async function S(e, t, n, r) {
      var o = new Set(t.flatMap(D)),
        a = n
          .filter(function (e) {
            var t = e.code,
              n = e.userWid;
            return (
              t === c &&
              D(n).some(function (e) {
                return o.has(e);
              })
            );
          })
          .map(function (e) {
            var t = e.userWid;
            return t;
          });
      a.length > 0 && (await b(e, a, r));
    }
    async function R(e, t, n, r) {
      if (
        !o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore() ||
        (await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(e))
      )
        return "retry";
      var a = o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e),
        i =
          o("WAWebGroupRootKeyGatingUtils").isKeyHistoryShareEnabled() &&
          !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
          (await I()),
        l = await o("WAWebGroupRootKeyParticipants").getGroupMembers(e);
      if ((l == null ? void 0 : l.isMeParticipant) !== !0) return L(l != null);
      var s = await Promise.all([
          o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e),
          o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
        ]),
        u = s[0],
        c = s[1];
      if (u == null || c == null || c.serverKeyId !== u.keyId) return "retry";
      var d = t != null ? await $(e, t) : await x(e);
      if (d.length === 0) return "retry";
      var m = i ? "trusted" : "none",
        p = await o("WAWebGroupRootKeyShareEntries").getShareKeyEntries(
          e,
          u,
          m,
        );
      return E(
        {
          groupWid: e,
          current: u,
          state: c,
          expectedKeyId: r,
          removalEpoch: a,
        },
        d.length,
        function () {
          return T(e, p, d, n, m);
        },
      );
    }
    function L(e) {
      return e ? "done" : "retry";
    }
    async function E(e, t, n) {
      var r = e.current,
        a = e.expectedKeyId,
        i = e.groupWid,
        l = e.removalEpoch,
        s = e.state;
      return a != null && !(await k(i, a, r.rootKey, s, l))
        ? "done"
        : (await n()) !== !0
          ? "retry"
          : (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] shared key ",
                  " with ",
                  " members of ",
                  "",
                ])),
              r.keyId,
              t,
              i.toLogString(),
            ),
            "done");
    }
    async function k(e, t, n, r, a) {
      if (
        r.serverKeyId !== t ||
        !(await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
          n,
          r.serverGroupPublicKey,
        ))
      )
        return !1;
      var i = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
      return (
        o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e) === a &&
        o("WAWebGroupRootKeyStore").hasSameServerKeyMaterial(r, i)
      );
    }
    async function I() {
      return (
        await o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd({ ignoreInit: !0 }),
        o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd()
      );
    }
    async function T(e, t, n, r, a, i) {
      i === void 0 && (i = null);
      var l = o("WAWebGroupRootKeyTelemetry").startTimer(),
        s = !1,
        u = await o("WAWebGroupRootKeyMsgSend")
          .sendGroupRootKeyProtocolMsg({
            groupWid: e,
            onLocalFailure: function () {
              s = !0;
            },
            protocolMessage: {
              type: o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
                .GROUP_ROOT_KEY_SHARE,
              groupRootKeyShare: { keys: t },
            },
            recipients: n,
            retryPayload: { kind: "share", history: a, requestedKeyId: i },
          })
          .catch(function (t) {
            throw (
              o("WAWebGroupRootKeyTelemetry").logShareSend({
                groupWid: e,
                reason: r,
                recipients: n,
                failed: !0,
                sent: !1,
                startMs: l,
              }),
              t
            );
          });
      return (
        (u != null || !o("WAWebRuntimeEnvironmentUtils").isServiceWorker()) &&
          o("WAWebGroupRootKeyTelemetry").logShareSend({
            failed: s,
            groupWid: e,
            reason: r,
            recipients: n,
            sent: u,
            startMs: l,
          }),
        u
      );
    }
    function D(e) {
      var t = [e.toString()];
      for (var n of [
        o("WAWebLidMigrationUtils").toUserLid(e),
        o("WAWebLidMigrationUtils").toPn(e),
      ])
        n != null && t.push(n.toString());
      return t;
    }
    async function x(e) {
      var t,
        n = await o("WAWebSchemaParticipant")
          .getParticipantTable()
          .get(e.toString());
      return ((t = n == null ? void 0 : n.participants) != null ? t : []).map(
        function (e) {
          return o("WAWebWidFactory").createWid(e);
        },
      );
    }
    async function $(e, t) {
      var n = await o("WAWebDBGroupsGroupMetadata").getGroupMetadata(e),
        r = o("WAWebLidMigrationUtils").toAddressingModeFactory(
          (n == null ? void 0 : n.isLidAddressingMode) === !0,
        );
      return t.map(function (e) {
        var t;
        return (t = r(e)) != null ? t : e;
      });
    }
    ((l.retryPublishedFirstShare = g),
      (l.distributeCurrentRootKey = b),
      (l.distributeCurrentRootKeyToChangedParticipants = S),
      (l.waitForRootKeyShareRole = I),
      (l.sendRootKeyShare = T));
  },
  98,
);
