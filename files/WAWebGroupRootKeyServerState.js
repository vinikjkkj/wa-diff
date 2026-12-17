__d(
  "WAWebGroupRootKeyServerState",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseQueue",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyCompanionRestriction",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebGroupRootKeyRecovery",
    "WAWebGroupRootKeyServerRefresh",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
    "WAWebLazyLoadedRetriable",
    "WAWebParseMexGroupEncryptionKey",
    "WAWebRuntimeEnvironmentUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = new (o("WAPromiseQueue").PromiseQueueMap)(),
      _ = new WeakMap();
    async function f(e, t) {
      var n = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e);
      if (
        !(
          n == null ||
          n.keyId < t.keyId ||
          (await o(
            "WAWebGroupRootKeyCompanionRestriction",
          ).isGroupRestrictedForCompanions(e))
        )
      ) {
        var r = o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e),
          a = _.get(e);
        if (
          !(
            a != null &&
            a.epoch === r &&
            a.currentId === n.keyId &&
            a.record.keyId === t.keyId &&
            a.record.keyUpdateTime === t.keyUpdateTime &&
            o("WAWebGroupRootKeyCrypto").constantTimeEqual(
              a.record.publicKeyPayload,
              t.publicKeyPayload,
            )
          )
        ) {
          var i = { record: t, currentId: n.keyId, epoch: r };
          _.set(e, i);
          try {
            if (
              t.keyId === n.keyId &&
              (await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
                n.rootKey,
                D(t),
              ))
            )
              return;
            var l = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
              s = await h(e, l, r);
            if (_.get(e) !== i) return;
            if (s == null) {
              _.delete(e);
              return;
            }
            var u = await o("WAWebGroupRootKeyStore").getCurrentGroupRootKey(e);
            u != null &&
              s.serverKeyId === u.keyId &&
              !(await o("WAWebGroupRootKeyCrypto").derivesGroupPublicKey(
                u.rootKey,
                s.serverGroupPublicKey,
              )) &&
              o("WAWebGroupDataEpoch").getGroupRemovalEpoch(e) === r &&
              _.get(e) === i &&
              o("WAWebGroupRootKeyTelemetry").logServerRecordCheck(
                e,
                "server_key_mismatch",
              );
          } catch (t) {
            throw (_.get(e) === i && _.delete(e), t);
          }
        }
      }
    }
    async function g(e) {
      if (!o("WAWebRuntimeEnvironmentUtils").isServiceWorker()) {
        _.delete(e);
        var t = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e);
        if (
          (t == null ? void 0 : t.serverKeyId) != null &&
          t.serverGroupPublicKey != null
        ) {
          var n;
          await f(e, {
            keyId: t.serverKeyId,
            keyUpdateTime: (n = t.serverKeyUpdateTime) != null ? n : null,
            publicKeyPayload: new Uint8Array(t.serverGroupPublicKey),
          });
        }
      }
    }
    async function h(t, n, a) {
      if (
        o("WAWebRuntimeEnvironmentUtils").isServiceWorker() ||
        (await o(
          "WAWebGroupRootKeyCompanionRestriction",
        ).isGroupRestrictedForCompanions(t))
      )
        return null;
      var i = await o("WAWebGroupRootKeyServerRefresh")
        .fetchServerGroupKey(t)
        .catch(function (t) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] could not confirm the server key record",
                  ])),
              )
              .catching(r("getErrorSafe")(t)),
            null
          );
        });
      return i == null || i.groupEncryptionKey == null
        ? null
        : p.enqueue(t.toString(), async function () {
            var e = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(t);
            return !o("WAWebGroupRootKeyStore").hasSameServerKeyRecord(n, e) ||
              I(i.groupEncryptionKey, e) ||
              (await o(
                "WAWebGroupRootKeyCompanionRestriction",
              ).isGroupRestrictedForCompanions(t)) ||
              o("WAWebGroupDataEpoch").getGroupRemovalEpoch(t) !== a
              ? null
              : ((await L(t, i, Date.now())) && R(t),
                o("WAWebGroupRootKeyStore").getGroupRootKeyState(t));
          });
    }
    var y = r("WAWebLazyLoadedRetriable")(function () {
      return r("JSResourceForInteraction")("WAWebGroupRootKeyDeferredReplay")
        .__setRef("WAWebGroupRootKeyServerState")
        .load();
    }, "GroupRootKeyDeferredReplay");
    function C(e, t, n) {
      return (
        t === void 0 &&
          (t = function () {
            return !0;
          }),
        n === void 0 &&
          (n = function () {
            return Promise.resolve(!0);
          }),
        p.enqueue(e.toString(), async function () {
          t() &&
            (await n()) &&
            (await o("WAWebGroupRootKeyStore").deleteGroupRootKeyData(e, t));
        })
      );
    }
    function b(e, t, n) {
      return (
        n === void 0 && (n = Date.now()),
        o("WAWebGroupRootKeyStore").canUseGroupRootKeyStore()
          ? p.enqueue(e.toString(), function () {
              return L(e, t, n);
            })
          : Promise.resolve(!1)
      );
    }
    function v(e, t, n) {
      return (
        n === void 0 && (n = Date.now()),
        b(e, t, n).then(function (n) {
          var a = t.groupEncryptionKey;
          return (
            a != null &&
              !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
              f(e, a).catch(function (e) {
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[group-root-key] failed to check the server key record",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("group-root-key-server-record-check-failed", {
                    sampling: 0.01,
                  });
              }),
            n
          );
        })
      );
    }
    function S(e, t) {
      var n = o("WAWebParseMexGroupEncryptionKey").parseMexServerGroupKey(t);
      return n == null
        ? Promise.resolve(!1)
        : v(e, n)
            .then(function (t) {
              return (R(e), t);
            })
            .catch(function (e) {
              return (
                o("WALogger")
                  .ERROR(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[group-root-key] failed to record the server keys",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("group-root-key-record-server-keys-failed", {
                    sampling: 0.01,
                  }),
                !1
              );
            });
    }
    function R(e) {
      o("WAWebRuntimeEnvironmentUtils").isServiceWorker() ||
        o("WAWebGroupRootKeyEntryPoints").requestRootKeyAfterOfflineDelivery(e);
    }
    async function L(e, t, n) {
      var a,
        i = await o("WAWebGroupRootKeyStore").getGroupRootKeyState(e),
        l = t.groupEncryptionKey;
      if (I(l, i))
        return (
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] ignoring a server response older than the recorded keys",
              ])),
          ),
          !1
        );
      if (
        (await o("WAWebGroupRootKeyStore").updateGroupRootKeyState(e, {
          serverKeyId: (a = l == null ? void 0 : l.keyId) != null ? a : null,
          serverKeyUpdateTime: k(l, i),
          serverGroupPublicKey: D(l),
          serverKeyFirstSeenTs: T(
            l,
            i,
            o("WAWebGroupRootKeyRecovery").toRootKeyRequestTime(n),
          ),
        }),
        l == null)
      )
        return !1;
      var s = l.keyId !== (i == null ? void 0 : i.serverKeyId);
      try {
        var u = l.keyUpdateTime;
        (u != null &&
          u !== (i == null ? void 0 : i.serverKeyUpdateTime) &&
          (await o("WAWebGroupRootKeyStore").recordCurrentRootKeyCreationTime(
            e,
            l.keyId,
            u * 1e3,
            n,
          )),
          s &&
            (await o(
              "WAWebGroupRootKeyStore",
            ).markCurrentGroupRootKeySuperseded(e, l.keyId, n)));
      } catch (e) {
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to update key retention after recording the server key",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-server-retention-write-failed", {
            sampling: 0.01,
          });
      }
      return (s && E(e), s);
    }
    function E(e) {
      o("WAWebRuntimeEnvironmentUtils").isWorker() ||
        (o("WAWebGroupRootKeyEntryPoints").retryPendingBootstrapImports([e]),
        y()
          .then(function (t) {
            return t.replayDeferredGroupRootKeyMsgsIfMembersKnown(e);
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to replay root key messages after a server key",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-server-key-replay-failed", {
                sampling: 0.01,
              });
          }));
    }
    function k(e, t) {
      return (e == null ? void 0 : e.keyUpdateTime) != null
        ? e.keyUpdateTime
        : e != null && e.keyId === (t == null ? void 0 : t.serverKeyId)
          ? t == null
            ? void 0
            : t.serverKeyUpdateTime
          : null;
    }
    function I(e, t) {
      var n,
        r,
        o,
        a = Math.max(
          (n = t == null ? void 0 : t.serverKeyId) != null ? n : -1,
          (r = t == null ? void 0 : t.highestVerifiedKeyId) != null ? r : -1,
        );
      return (
        a >= 0 && ((o = e == null ? void 0 : e.keyId) != null ? o : -1) < a
      );
    }
    function T(e, t, n) {
      if (e == null) return null;
      var r = t == null ? void 0 : t.serverKeyFirstSeenTs;
      return e.keyId === (t == null ? void 0 : t.serverKeyId) && r != null
        ? r
        : n;
    }
    function D(e) {
      var t;
      return (t = e == null ? void 0 : e.publicKeyPayload.slice().buffer) !=
        null
        ? t
        : null;
    }
    ((l.recheckCurrentGroupRootKey = g),
      (l.confirmServerGroupKey = h),
      (l.deleteGroupRootKeyDataAfterServerRecords = C),
      (l.recordServerGroupKey = b),
      (l.recordObservedServerGroupKey = v),
      (l.handleGroupInfoServerKey = S),
      (l.requestMissingRootKeyAfterServerChange = R));
  },
  98,
);
