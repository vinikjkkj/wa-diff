__d(
  "WAWebGroupRootKeyEntryPoints",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebGroupDataEpoch",
    "WAWebGroupRootKeyDeferMsg",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyTelemetryWakeup",
    "WAWebGroupType",
    "WAWebLazyLoadedRetriable",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSchemaGroupRootKeyState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b, v, S, R, L, E, k, I, T;
    function D(e, t, n) {
      return !e.isGroup() || n.type !== "retry"
        ? null
        : t.then(
            async function (t) {
              if (
                t != null ||
                !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
              )
                return null;
              var r = await x();
              return r.admitGroupRootKeyRetry(e, n);
            },
            function () {
              return null;
            },
          );
    }
    var x = (T = r("WAWebLazyLoadedRetriable"))(function () {
      return r("JSResourceForInteraction")("WAWebGroupRootKeyRetry")
        .__setRef("WAWebGroupRootKeyEntryPoints")
        .load();
    }, "GroupRootKeyRetry");
    async function $() {
      try {
        var t = await r("JSResourceForInteraction")("WAWebABPropsCache")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
        (await t.waitForABPropConfigsReady(),
          o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
            (await (await x()).replayAfterOfflineDelivery()));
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
    var P = T(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDeferredReplay")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDeferredReplay"),
      N = T(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyStore")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyStore"),
      M = T(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDeletion")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDeletion"),
      w = T(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyServerState")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyServerState"),
      A = T(function () {
        return r("JSResourceForInteraction")(
          "WAWebMexGroupEncryptionKeysUpdateHandler",
        )
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "MexGroupEncryptionKeysUpdateHandler"),
      F = T(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyJoinRefresh")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyJoinRefresh");
    function O() {
      return B() && o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled();
    }
    function B() {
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
    var W = T(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDistribution")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDistribution"),
      q = T(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyRecovery")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyRecovery"),
      U = !1,
      V = 0,
      H = 5 * 1e3,
      G = Promise.resolve(),
      z = T(function () {
        return r("JSResourceForInteraction")(
          "WAWebImportHistorySyncGroupRootKeys",
        )
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "ImportHistorySyncGroupRootKeys");
    async function j() {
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
        (N()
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
    async function K(e) {
      (Q(e),
        o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() &&
          (await X(e)));
    }
    async function Q(e) {
      try {
        var t = await P();
        await t.pruneExpiredDeferredGroupRootKeyMsgs(e);
      } catch (e) {
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to prune stored root key messages",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-deferred-prune-failed", { sampling: 0.01 });
      }
    }
    async function X(e) {
      var t = await Promise.all([N(), M()]),
        n = t[0],
        r = t[1];
      (await n.pruneExpiredGroupRootKeys(e),
        await r.purgeGroupRootKeyDataOfLeftGroups());
    }
    async function Y(e, t, n) {
      if (
        (t === void 0 && (t = o("WAWebGroupDataEpoch").getGroupJoinEpoch(e)),
        n === void 0 && (n = !1),
        !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() &&
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
      )
        return !0;
      try {
        var a = await M();
        return await a.deleteGroupRootKeyDataAfterWriters(e, t, n);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to delete a group's root key data",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-delete-failed", { sampling: 0.01 }),
          !1
        );
      }
    }
    function J(e, t) {
      !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
        !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
        w()
          .then(function (n) {
            return n.handleGroupInfoServerKey(e, t);
          })
          .catch(function (e) {
            return (
              o("WALogger")
                .ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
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
            t || ie([e]);
          });
    }
    function Z(e) {
      o("WAWebRuntimeEnvironmentUtils").isServiceWorker() ||
        w()
          .then(function (t) {
            return t.recheckCurrentGroupRootKey(e);
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] could not check a newly stored current key",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          });
    }
    async function ee(e, t, n) {
      if (!(!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() || !B()))
        try {
          var a = await N(),
            i = await a.recordRootKeyMembershipEvent(e, t, n);
          i &&
            t === "promotedAtMs" &&
            !o("WAWebRuntimeEnvironmentUtils").isWorker() &&
            te(e);
        } catch (e) {
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to record membership for key recovery",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-recovery-membership-failed");
        }
    }
    async function te(e) {
      try {
        await o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd({ ignoreInit: !0 });
        var t = await q();
        await t.maybeRequestMissingRootKey(e, "server_state");
      } catch (e) {
        o("WALogger")
          .ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to start recovery after offline delivery",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-promotion-recovery-failed");
      }
    }
    async function ne(e, t) {
      if (
        !(
          !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
        )
      )
        try {
          var n = await F();
          n.refreshServerGroupKeyAfterJoin(e, t);
        } catch (e) {
          o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to load the join key refresh",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-join-refresh-load-failed", {
              sampling: 0.01,
            });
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
          var n = await A();
          await n.mexHandleGroupEncryptionKeysUpdate(e, t);
        } catch (e) {
          throw (
            o("WALogger")
              .ERROR(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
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
    function oe(e) {
      return o("WAWebGroupRootKeyDeferMsg").deferGroupRootKeyMsg(e);
    }
    async function ae(e) {
      if (e.length !== 0) {
        var t = await P();
        await t.replayStoredGroupRootKeyMsgs(e);
      }
    }
    function ie(e) {
      if (
        !(
          o("WAWebRuntimeEnvironmentUtils").isWorker() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          e.length === 0
        )
      ) {
        for (var t of e) {
          var n = ce.get(t.toString());
          n != null && (ce.delete(t.toString()), de(t, n));
        }
        (pe(e),
          P()
            .then(function (t) {
              return t.replayDeferredGroupRootKeyMsgs(e);
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  C ||
                    (C = babelHelpers.taggedTemplateLiteralLoose([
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
    async function le(e, t, n) {
      if (
        (n === void 0 && (n = null),
        !!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
      )
        try {
          var a = await W();
          await a.distributeCurrentRootKey(e, t, n);
        } catch (e) {
          o("WALogger")
            .ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to load key distribution",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-distribution-load-failed", {
              sampling: 0.01,
            });
        }
    }
    async function se(e, t, n, a) {
      if (o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
        try {
          var i = await W();
          await i.distributeCurrentRootKeyToChangedParticipants(e, t, n, a);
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
    function ue(e) {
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
        de(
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
    var ce = new Map();
    function de(e, t, n) {
      (n === void 0 && (n = !0),
        q()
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
                              S ||
                                (S = babelHelpers.taggedTemplateLiteralLoose([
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
                (ce.set(s, [].concat((i = ce.get(s)) != null ? i : [], l)),
                n && (await a.isGroupMemberListKnown(e)))
              ) {
                var u,
                  c = (u = ce.get(s)) != null ? u : [];
                (ce.delete(s), de(e, c, !1));
              }
            }
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                R ||
                  (R = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to answer an invite link join",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-link-join-failed", { sampling: 0.01 });
          }));
    }
    async function me() {
      try {
        await _e();
        var e = await q();
        return await e.sweepMissingRootKeys();
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] root key recovery sweep failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-sweep-failed", { sampling: 0.01 }),
          null
        );
      }
    }
    function pe(e) {
      !U ||
        V > 0 ||
        e.length === 0 ||
        z()
          .then(function (t) {
            return t.reconcileBootstrapKeys(e);
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to restore held bootstrap keys",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-bootstrap-retry-failed", {
                sampling: 0.01,
              });
          });
    }
    async function _e() {
      if (!(!U && V === 0))
        try {
          var e = await z();
          await e.importUnstoredBootstrapKeys();
        } catch (e) {
          o("WALogger")
            .ERROR(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to import kept bootstrap keys",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-bootstrap-retry-failed", {
              sampling: 0.01,
            });
        }
    }
    async function fe(e) {
      if (
        !(
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          !e.some(function (e) {
            return e.groupRootKeys.length > 0;
          })
        )
      ) {
        V++;
        var t = G.then(function () {
          return z();
        })
          .then(async function (t) {
            var n = await t.stageHistorySyncGroupRootKeys(e);
            t.importHistorySyncGroupRootKeys(n)
              .then(function (e) {
                U || (U = e);
              })
              .finally(function () {
                V--;
              });
          })
          .catch(function (e) {
            (V--,
              o("WALogger")
                .ERROR(
                  I ||
                    (I = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to stage bootstrap root keys",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-root-key-bootstrap-stage-failed", {
                  sampling: 0.01,
                }));
          });
        ((G = t), await he(t));
      }
    }
    function ge() {
      return he(G);
    }
    async function he(e) {
      var t;
      (await Promise.race([
        e,
        new Promise(function (e) {
          t = self.setTimeout(e, H);
        }),
      ]),
        self.clearTimeout(t));
    }
    ((l.maybeAdmitGroupProtocolRetry = D),
      (l.replayPendingGroupProtocolRetries = $),
      (l.shouldFetchServerGroupKeys = O),
      (l.catchUpGroupRootKeyTelemetry = j),
      (l.pruneExpiredGroupRootKeys = K),
      (l.deleteGroupRootKeyData = Y),
      (l.handleGroupInfoServerKey = J),
      (l.onStoredCurrentGroupRootKeyChanged = Z),
      (l.noteGroupRootKeyMembershipEvent = ee),
      (l.requestRootKeyAfterOfflineDelivery = te),
      (l.refreshServerGroupKeyAfterJoin = ne),
      (l.mexHandleGroupEncryptionKeysUpdate = re),
      (l.deferGroupRootKeyMsg = oe),
      (l.replayStoredGroupRootKeyMsgs = ae),
      (l.replayGroupRootKeyMsgsAfterMembershipSync = ie),
      (l.distributeCurrentRootKey = le),
      (l.distributeCurrentRootKeyToChangedParticipants = se),
      (l.answerInviteLinkJoins = ue),
      (l.runRootKeyRecoverySweep = me),
      (l.retryPendingBootstrapImports = pe),
      (l.stageHistorySyncGroupRootKeys = fe),
      (l.waitForBootstrapKeysStaged = ge));
  },
  98,
);
