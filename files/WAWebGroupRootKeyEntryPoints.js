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
    "WAWebSchemaGroupRootKey",
    "WAWebSchemaGroupRootKeyState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b, v, S, R, L, E, k, I, T, D, x;
    function $(e, t, n) {
      return !e.isGroup() || n.type !== "retry"
        ? null
        : t.then(async function (t) {
            if (
              t != null ||
              !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
            )
              return null;
            var r = await P();
            return r.admitGroupRootKeyRetry(e, n);
          }, o("WAWebNullFunc").returnNull);
    }
    var P = (x = r("WAWebLazyLoadedRetriable"))(function () {
      return r("JSResourceForInteraction")("WAWebGroupRootKeyRetry")
        .__setRef("WAWebGroupRootKeyEntryPoints")
        .load();
    }, "GroupRootKeyRetry");
    async function N() {
      try {
        var t = await r("JSResourceForInteraction")("WAWebABPropsCache")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
        (await t.waitForABPropConfigsReady(),
          o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
            (await (await P()).replayAfterOfflineDelivery()));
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
    var M = x(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDeferredReplay")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDeferredReplay"),
      w = x(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyStore")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyStore"),
      A = x(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDeletion")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDeletion"),
      F = x(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyServerState")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyServerState"),
      O = x(function () {
        return r("JSResourceForInteraction")(
          "WAWebMexGroupEncryptionKeysUpdateHandler",
        )
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "MexGroupEncryptionKeysUpdateHandler"),
      B = x(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyJoinRefresh")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyJoinRefresh");
    function W() {
      return q() && o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled();
    }
    function q() {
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
    var U = x(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyDistribution")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyDistribution"),
      V = x(function () {
        return r("JSResourceForInteraction")("WAWebGroupRootKeyRecovery")
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "GroupRootKeyRecovery"),
      H = !1,
      G = 0,
      z = 5 * 1e3,
      j = Promise.resolve(),
      K = x(function () {
        return r("JSResourceForInteraction")(
          "WAWebImportHistorySyncGroupRootKeys",
        )
          .__setRef("WAWebGroupRootKeyEntryPoints")
          .load();
      }, "ImportHistorySyncGroupRootKeys");
    async function Q() {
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
        (w()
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
    async function X(e) {
      (Y(e),
        o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() &&
          (await J(e)));
    }
    async function Y(e) {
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
        var n = await M();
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
    async function J(e) {
      var t = await Z().catch(function (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to check for stored root keys",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !0
        );
      });
      if (t) {
        var n = await Promise.all([w(), A()]),
          a = n[0],
          i = n[1];
        (await a.pruneExpiredGroupRootKeys(e),
          await i.purgeGroupRootKeyDataOfLeftGroups());
      }
    }
    async function Z() {
      var e = await Promise.all([
          o("WAWebSchemaGroupRootKeyState").getGroupRootKeyStateTable().count(),
          o("WAWebSchemaGroupRootKey").canUseGroupRootKeyTable()
            ? o("WAWebSchemaGroupRootKey").getGroupRootKeyTable().count()
            : 0,
        ]),
        t = e[0],
        n = e[1];
      return t > 0 || n > 0;
    }
    async function ee(e, t, n) {
      if (
        (t === void 0 && (t = o("WAWebGroupDataEpoch").getGroupJoinEpoch(e)),
        n === void 0 && (n = !1),
        !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() &&
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
      )
        return !0;
      try {
        var a = await A();
        return await a.deleteGroupRootKeyDataAfterWriters(e, t, n);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to delete a group's root key data",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-delete-failed", { sampling: 0.01 }),
          !1
        );
      }
    }
    function te(e, t) {
      !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
        !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
        F()
          .then(function (n) {
            return n.handleGroupInfoServerKey(e, t);
          })
          .catch(function (e) {
            return (
              o("WALogger")
                .ERROR(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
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
            t || ue([e]);
          });
    }
    function ne(e) {
      o("WAWebRuntimeEnvironmentUtils").isServiceWorker() ||
        F()
          .then(function (t) {
            return t.recheckCurrentGroupRootKey(e);
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] could not check a newly stored current key",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          });
    }
    async function re(e, t, n) {
      if (!(!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() || !q()))
        try {
          var a = await w(),
            i = await a.recordRootKeyMembershipEvent(e, t, n);
          i &&
            t === "promotedAtMs" &&
            !o("WAWebRuntimeEnvironmentUtils").isWorker() &&
            oe(e);
        } catch (e) {
          o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to record membership for key recovery",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-recovery-membership-failed");
        }
    }
    async function oe(e) {
      try {
        await o(
          "WAWebEventsWaitForOfflineDeliveryEnd",
        ).waitForOfflineDeliveryEnd({ ignoreInit: !0 });
        var t = await V();
        await t.maybeRequestMissingRootKey(e, "server_state");
      } catch (e) {
        o("WALogger")
          .ERROR(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[group-root-key] failed to start recovery after offline delivery",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-root-key-promotion-recovery-failed");
      }
    }
    async function ae(e, t) {
      if (
        !(
          !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
        )
      )
        try {
          var n = await B();
          n.refreshServerGroupKeyAfterJoin(e, t);
        } catch (e) {
          o("WALogger")
            .ERROR(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to load the join key refresh",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-join-refresh-load-failed", {
              sampling: 0.01,
            });
        }
    }
    async function ie(e, t) {
      if (
        !(
          !o("WAWebSchemaGroupRootKeyState").canUseGroupRootKeyStateTable() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
        )
      )
        try {
          var n = await O();
          await n.mexHandleGroupEncryptionKeysUpdate(e, t);
        } catch (e) {
          throw (
            o("WALogger")
              .ERROR(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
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
    function le(e) {
      return o("WAWebGroupRootKeyDeferMsg").deferGroupRootKeyMsg(e);
    }
    async function se(e) {
      if (e.length !== 0) {
        var t = await M();
        await t.replayStoredGroupRootKeyMsgs(e);
      }
    }
    function ue(e) {
      if (
        !(
          o("WAWebRuntimeEnvironmentUtils").isWorker() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          e.length === 0
        )
      ) {
        for (var t of e) {
          var n = pe.get(t.toString());
          n != null && (pe.delete(t.toString()), _e(t, n));
        }
        (ge(e),
          M()
            .then(function (t) {
              return t.replayDeferredGroupRootKeyMsgs(e);
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  v ||
                    (v = babelHelpers.taggedTemplateLiteralLoose([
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
    async function ce(e, t, n) {
      if (
        (n === void 0 && (n = null),
        !!o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
      )
        try {
          var a = await U();
          await a.distributeCurrentRootKey(e, t, n);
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
    async function de(e, t, n, a) {
      if (o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
        try {
          var i = await U();
          await i.distributeCurrentRootKeyToChangedParticipants(e, t, n, a);
        } catch (e) {
          o("WALogger")
            .ERROR(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to load key distribution",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-distribution-load-failed", {
              sampling: 0.01,
            });
        }
    }
    function me(e) {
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
        _e(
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
    var pe = new Map();
    function _e(e, t, n) {
      (n === void 0 && (n = !0),
        V()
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
                              L ||
                                (L = babelHelpers.taggedTemplateLiteralLoose([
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
                (pe.set(s, [].concat((i = pe.get(s)) != null ? i : [], l)),
                n && (await a.isGroupMemberListKnown(e)))
              ) {
                var u,
                  c = (u = pe.get(s)) != null ? u : [];
                (pe.delete(s), _e(e, c, !1));
              }
            }
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to answer an invite link join",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-link-join-failed", { sampling: 0.01 });
          }));
    }
    async function fe() {
      try {
        await he();
        var e = await V();
        return await e.sweepMissingRootKeys();
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] root key recovery sweep failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-sweep-failed", { sampling: 0.01 }),
          null
        );
      }
    }
    function ge(e) {
      !H ||
        G > 0 ||
        e.length === 0 ||
        K()
          .then(function (t) {
            return t.reconcileBootstrapKeys(e);
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                I ||
                  (I = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to restore held bootstrap keys",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-bootstrap-retry-failed", {
                sampling: 0.01,
              });
          });
    }
    async function he() {
      if (!(!H && G === 0))
        try {
          var e = await K();
          await e.importUnstoredBootstrapKeys();
        } catch (e) {
          o("WALogger")
            .ERROR(
              T ||
                (T = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to import kept bootstrap keys",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-bootstrap-retry-failed", {
              sampling: 0.01,
            });
        }
    }
    async function ye(e) {
      if (
        !(
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() ||
          !e.some(function (e) {
            return e.groupRootKeys.length > 0;
          })
        )
      ) {
        G++;
        var t = j
          .then(function () {
            return K();
          })
          .then(async function (t) {
            var n = await t.stageHistorySyncGroupRootKeys(e);
            t.importHistorySyncGroupRootKeys(n)
              .then(function (e) {
                H || (H = e);
              })
              .finally(function () {
                G--;
              });
          })
          .catch(function (e) {
            (G--,
              o("WALogger")
                .ERROR(
                  D ||
                    (D = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-root-key] failed to stage bootstrap root keys",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("group-root-key-bootstrap-stage-failed", {
                  sampling: 0.01,
                }));
          });
        ((j = t), await be(t));
      }
    }
    function Ce() {
      return be(j);
    }
    async function be(e) {
      var t;
      (await Promise.race([
        e,
        new Promise(function (e) {
          t = self.setTimeout(e, z);
        }),
      ]),
        self.clearTimeout(t));
    }
    ((l.maybeAdmitGroupProtocolRetry = $),
      (l.replayPendingGroupProtocolRetries = N),
      (l.shouldFetchServerGroupKeys = W),
      (l.catchUpGroupRootKeyTelemetry = Q),
      (l.pruneExpiredGroupRootKeys = X),
      (l.deleteGroupRootKeyData = ee),
      (l.handleGroupInfoServerKey = te),
      (l.onStoredCurrentGroupRootKeyChanged = ne),
      (l.noteGroupRootKeyMembershipEvent = re),
      (l.requestRootKeyAfterOfflineDelivery = oe),
      (l.refreshServerGroupKeyAfterJoin = ae),
      (l.mexHandleGroupEncryptionKeysUpdate = ie),
      (l.deferGroupRootKeyMsg = le),
      (l.replayStoredGroupRootKeyMsgs = se),
      (l.replayGroupRootKeyMsgsAfterMembershipSync = ue),
      (l.distributeCurrentRootKey = ce),
      (l.distributeCurrentRootKeyToChangedParticipants = de),
      (l.answerInviteLinkJoins = me),
      (l.runRootKeyRecoverySweep = fe),
      (l.retryPendingBootstrapImports = ge),
      (l.stageHistorySyncGroupRootKeys = ye),
      (l.waitForBootstrapKeysStaged = Ce));
  },
  98,
);
