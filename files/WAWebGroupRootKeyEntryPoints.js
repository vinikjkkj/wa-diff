__d(
  "WAWebGroupRootKeyEntryPoints",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebApiDeferredMessagesStorage",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyDeferMsg",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyTelemetryWakeup",
    "WAWebGroupType",
    "WAWebLazyLoadedRetriable",
    "WAWebNullFunc",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSchemaGroupRootKeyState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b, v, S, R, L, E, k, I, T, D;
    function x(e, t, n) {
      return !e.isGroup() || n.type !== "retry"
        ? null
        : t.then(async function (t) {
            if (
              t != null ||
              !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
            )
              return null;
            var r = await $();
            return r.admitGroupRootKeyRetry(e, n);
          }, o("WAWebNullFunc").returnNull);
    }
    var $ = (D = r("WAWebLazyLoadedRetriable"))(function () {
      return r("JSResourceForInteraction")("WAWebGroupRootKeyRetry")
        .__setRef("WAWebGroupRootKeyEntryPoints")
        .load();
    }, "GroupRootKeyRetry");
    async function P() {
      try {
        var t = await r("JSResourceForInteraction")("WAWebABPropsCache")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
        (await t.waitForABPropConfigsReady(),
          o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
            (await (await $()).replayAfterOfflineDelivery()));
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] pending protocol retry replay failed",
              ])),
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    var N = D(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDeferredReplay")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDeferredReplay"),
      M = D(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyStore")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyStore"),
      w = D(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDeletion")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDeletion"),
      A = D(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyServerState")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyServerState"),
      F = D(function () {
        return r("JSResourceForInteraction")(
          "WAWebMexGroupEncryptionKeysUpdateHandler",
        )
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "MexGroupEncryptionKeysUpdateHandler"),
      O = D(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyJoinRefresh")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyJoinRefresh");
    function B() {
      return W() && o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled();
    }
    function W() {
      try {
        return o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] model storage unavailable; not asking for the group key",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    var q = D(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDistribution")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDistribution"),
      U = D(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyRecovery")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyRecovery"),
      V = !1,
      H = 0,
      G = 5 * 1e3,
      z = Promise.resolve(),
      j = D(function () {
        return r("JSResourceForInteraction")(
          "WAWebImportHistorySyncGroupRootKeys",
        )
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "ImportHistorySyncGroupRootKeys");
    async function K() {
      try {
        var e = await r("JSResourceForInteraction")("WAWebABPropsCache")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
        if (
          (await e.waitForABPropConfigsReady(),
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
            !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable())
        )
          return;
        (M()
          .then(function (e) {
            return e.pruneExpiredGroupRootKeys(Date.now());
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to purge expired keys at startup",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-startup-purge-failed", {
                sampling: 0.01,
              });
          }),
          await o(
            "WAWebEventsWaitForOfflineDeliveryEnd",
          ).waitForOfflineDeliveryEnd({ ignoreInit: !0 }),
          await o(
            "WAWebGroupRootKeyTelemetryWakeup",
          ).runDueGroupRootKeyTelemetry());
      } catch (e) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] telemetry catch-up failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-telemetry-catch-up-failed", {
            sampling: 0.01,
          });
      }
    }
    async function Q(e) {
      (X(e),
        o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() &&
          (await Y(e)));
    }
    async function X(e) {
      try {
        var t = await o("WAWebApiDeferredMessagesStorage")
          .hasDeferredMessages()
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to check for deferred messages",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              !0
            );
          });
        if (!t) return;
        var n = await N();
        await n.pruneExpiredDeferredGroupRootKeyMsgs(e);
      } catch (e) {
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to prune stored root key messages",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-deferred-prune-failed", { sampling: 0.01 });
      }
    }
    async function Y(e) {
      var t = await Promise.all([M(), w()]),
        n = t[0],
        r = t[1];
      (await n.pruneExpiredGroupRootKeys(e),
        await r.purgeGroupRootKeyDataOfLeftGroups());
    }
    async function J(e, t, n) {
      if (
        (t === void 0 && (t = o("WAWebGroupDataEpoch").getGroupJoinEpoch(e)),
        n === void 0 && (n = !1),
        !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() &&
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
      )
        return !0;
      try {
        var a = await w();
        return await a.deleteGroupRootKeyDataAfterWriters(e, t, n);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to delete a group's root key data",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-delete-failed", { sampling: 0.01 }),
          !1
        );
      }
    }
    function Z(e, t) {
      !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
        !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
        A()
          .then(function (n) {
            return n.handleGroupInfoServerKey(e, t);
          })
          .catch(function (e) {
            return (
              o("WALogger")
                .ERROR(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to load the server key state",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-root-key-server-state-load-failed", {
                  sampling: 0.01,
                }),
              !1
            );
          })
          .then(function (t) {
            t || le([e]);
          });
    }
    function ee(e) {
      o("WAWebRuntimeEnvironmentUtils").isServiceWorker() ||
        A()
          .then(function (t) {
            return t.recheckCurrentGroupRootKey(e);
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] could not check a newly stored current key",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          });
    }
    async function te(e, t, n) {
      if (!(!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() || !W()))
        try {
          var a = await M(),
            i = await a.recordRootKeyMembershipEvent(e, t, n);
          i &&
            t === "promotedAtMs" &&
            !o("WAWebRuntimeEnvironmentUtils").isWorker() &&
            ne(e);
        } catch (e) {
          o("WALogger")
            .ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to record membership for key recovery",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-recovery-membership-failed");
        }
    }
    async function ne(e) {
      try {
        await o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd({ ignoreInit: !0 });
        var t = await U();
        await t.maybeRequestMissingRootKey(e, "server_state");
      } catch (e) {
        o("WALogger")
          .ERROR(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to start recovery after offline delivery",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-promotion-recovery-failed");
      }
    }
    async function re(e, t) {
      if (
        !(
          !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
        )
      )
        try {
          var n = await O();
          n.refreshServerGroupKeyAfterJoin(e, t);
        } catch (e) {
          o("WALogger")
            .ERROR(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to load the join key refresh",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-join-refresh-load-failed", {
              sampling: 0.01,
            });
        }
    }
    async function oe(e, t) {
      if (
        !(
          !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
        )
      )
        try {
          var n = await F();
          await n.mexHandleGroupEncryptionKeysUpdate(e, t);
        } catch (e) {
          throw (
            o("WALogger")
              .ERROR(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to record a group key update",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-keys-update-failed", {
                sampling: 0.01,
              }),
            e
          );
        }
    }
    function ae(e) {
      return o("WAWebGroupRootKeyDeferMsg").deferGroupRootKeyMsg(e);
    }
    async function ie(e) {
      if (e.length !== 0) {
        var t = await N();
        await t.replayStoredGroupRootKeyMsgs(e);
      }
    }
    function le(e) {
      if (
        !(
          o("WAWebRuntimeEnvironmentUtils").isWorker() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          e.length === 0
        )
      ) {
        for (var t of e) {
          var n = de.get(t.toString());
          n != null && (de.delete(t.toString()), me(t, n));
        }
        (_e(e),
          N()
            .then(function (t) {
              return t.replayDeferredGroupRootKeyMsgs(e);
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to replay root key messages after a member list sync",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-root-key-membership-replay-failed", {
                  sampling: 0.01,
                });
            }));
      }
    }
    async function se(e, t, n) {
      if (
        (n === void 0 && (n = null),
        !!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
      )
        try {
          var a = await q();
          await a.distributeCurrentRootKey(e, t, n);
        } catch (e) {
          o("WALogger")
            .ERROR(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to load key distribution",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-distribution-load-failed", {
              sampling: 0.01,
            });
        }
    }
    async function ue(e, t, n, a) {
      if (o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
        try {
          var i = await q();
          await i.distributeCurrentRootKeyToChangedParticipants(e, t, n, a);
        } catch (e) {
          o("WALogger")
            .ERROR(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to load key distribution",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-distribution-load-failed", {
              sampling: 0.01,
            });
        }
    }
    function ce(e) {
      var t = e.addReason,
        n = e.groupWid,
        r = e.isOffline,
        a = e.joinedAtMs,
        i = e.joiners;
      if (
        !(
          t !== o("WAWebGroupType").ADD_REASON.INVITE ||
          i.length === 0 ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
        )
      ) {
        var l = Date.now();
        me(
          n,
          i.map(function (e) {
            return {
              groupWid: n,
              isOffline: r,
              keyId: null,
              receivedAtMs: l,
              requester: e,
              sentAtMs: a,
              shareReason: "group_join",
            };
          }),
        );
      }
    }
    var de = new Map();
    function me(e, t, n) {
      (n === void 0 && (n = !0),
        U()
          .then(async function (a) {
            var i,
              l = (
                await Promise.all(
                  t.map(function (e) {
                    return a.respondToRootKeyRequest(e).then(
                      function (t) {
                        return t ? [e] : [];
                      },
                      function (e) {
                        return (
                          o("WALogger")
                            .ERROR(
                              R ||
                                (R = babelHelpers.taggedTemplateLiteralLoose([
                                  "[group-root-key] failed to answer an invite link join",
                                ])),
                            )
                            .catching(r("getErrorSafe")(e))
                            .sendLogs("group-root-key-link-join-failed", {
                              sampling: 0.01,
                            }),
                          []
                        );
                      },
                    );
                  }),
                )
              ).flat();
            if (l.length !== 0) {
              var s = e.toString();
              if (
                (de.set(s, [].concat((i = de.get(s)) != null ? i : [], l)),
                n && (await a.isGroupMemberListKnown(e)))
              ) {
                var u,
                  c = (u = de.get(s)) != null ? u : [];
                (de.delete(s), me(e, c, !1));
              }
            }
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                L ||
                  (L = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to answer an invite link join",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-link-join-failed", { sampling: 0.01 });
          }));
    }
    async function pe() {
      try {
        await fe();
        var e = await U();
        return await e.sweepMissingRootKeys();
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] root key recovery sweep failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-sweep-failed", { sampling: 0.01 }),
          null
        );
      }
    }
    function _e(e) {
      !V ||
        H > 0 ||
        e.length === 0 ||
        j()
          .then(function (t) {
            return t.reconcileBootstrapKeys(e);
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                k ||
                  (k = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to restore held bootstrap keys",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-bootstrap-retry-failed", {
                sampling: 0.01,
              });
          });
    }
    async function fe() {
      if (!(!V && H === 0))
        try {
          var e = await j();
          await e.importUnstoredBootstrapKeys();
        } catch (e) {
          o("WALogger")
            .ERROR(
              I ||
                (I = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to import kept bootstrap keys",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-bootstrap-retry-failed", {
              sampling: 0.01,
            });
        }
    }
    async function ge(e) {
      if (
        !(
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          !e.some(function (e) {
            return e.groupRootKeys.length > 0;
          })
        )
      ) {
        H++;
        var t = z
          .then(function () {
            return j();
          })
          .then(async function (t) {
            var n = await t.stageHistorySyncGroupRootKeys(e);
            t.importHistorySyncGroupRootKeys(n)
              .then(function (e) {
                V || (V = e);
              })
              .finally(function () {
                H--;
              });
          })
          .catch(function (e) {
            (H--,
              o("WALogger")
                .ERROR(
                  T ||
                    (T = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to stage bootstrap root keys",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-root-key-bootstrap-stage-failed", {
                  sampling: 0.01,
                }));
          });
        ((z = t), await ye(t));
      }
    }
    function he() {
      return ye(z);
    }
    async function ye(e) {
      var t;
      (await Promise.race([
        e,
        new Promise(function (e) {
          t = self.setTimeout(e, G);
        }),
      ]),
        self.clearTimeout(t));
    }
    ((l.maybeAdmitGroupProtocolRetry = x),
      (l.replayPendingGroupProtocolRetries = P),
      (l.shouldFetchServerGroupKeys = B),
      (l.catchUpGroupRootKeyTelemetry = K),
      (l.pruneExpiredGroupRootKeys = Q),
      (l.deleteGroupRootKeyData = J),
      (l.handleGroupInfoServerKey = Z),
      (l.onStoredCurrentGroupRootKeyChanged = ee),
      (l.noteGroupRootKeyMembershipEvent = te),
      (l.requestRootKeyAfterOfflineDelivery = ne),
      (l.refreshServerGroupKeyAfterJoin = re),
      (l.mexHandleGroupEncryptionKeysUpdate = oe),
      (l.deferGroupRootKeyMsg = ae),
      (l.replayStoredGroupRootKeyMsgs = ie),
      (l.replayGroupRootKeyMsgsAfterMembershipSync = le),
      (l.distributeCurrentRootKey = se),
      (l.distributeCurrentRootKeyToChangedParticipants = ue),
      (l.answerInviteLinkJoins = ce),
      (l.runRootKeyRecoverySweep = pe),
      (l.retryPendingBootstrapImports = _e),
      (l.stageHistorySyncGroupRootKeys = ge),
      (l.waitForBootstrapKeysStaged = he));
  },
  98,
);
