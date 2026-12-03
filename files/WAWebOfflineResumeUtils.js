__d(
  "WAWebOfflineResumeUtils",
  [
    "WABackoffUtils",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseLoop",
    "WAWebAppTracker",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBlocklistMigration",
    "WAWebBoolFunc",
    "WAWebClearDanglingReceipts",
    "WAWebCoexV2MessageAckProjection",
    "WAWebDbEncryptionKey",
    "WAWebGetMessageCache",
    "WAWebLogoutReasonConstants",
    "WAWebMessageReceiptBatcher",
    "WAWebNetworkStatus",
    "WAWebOffdStorageUpdateOfflinePeerReceipts",
    "WAWebOfflineDeviceCache",
    "WAWebOfflineSyncQplSession",
    "WAWebPageLoadLogging",
    "WAWebPruneExpiredMessagesWithAddOns",
    "WAWebPushNotificationsOfflineBbApi",
    "WAWebReloadCrashAnnotations",
    "WAWebReloadReason",
    "WAWebSocketLogoutJob",
    "WAWebUserPrefsHistorySync",
    "WAWebWamOfflineResumeReporter",
    "WAWebWorkerSafeBackendApi",
    "cr:11133",
    "cr:18497",
    "cr:37442",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v = (e = n("cr:37442")) != null ? e : {},
      S = v.reconcileMetaAiUnreadCounts,
      R = { MIN_MESSAGE: 20, LIMIT_WITH_MESSAGE: 50, MAX_STANZA: 200 };
    async function L() {
      (o("WAWebGetMessageCache").getMessageCache().createSnapshot(),
        o(
          "WAWebOfflineDeviceCache",
        ).OfflinePendingDeviceCache.createSnapshot());
      var e = [
        o("WAWebGetMessageCache").getMessageCache().checkpointQueueWait(),
        o(
          "WAWebOfflineDeviceCache",
        ).OfflinePendingDeviceCache.checkpointQueue.wait(),
      ];
      (e.push(
        o("WAWebMessageReceiptBatcher").receiptBatcher.runActiveBatches(),
        o("WAWebCoexV2MessageAckProjection").flushCoexV2OfflineMessageAckWork(),
      ),
        await Promise.all(e));
    }
    function E() {
      return r("WAWebNetworkStatus").online
        ? o("WAPromiseLoop").promiseLoop(
            async function (e, t, n) {
              var r = o("WAPromiseDelays").delayMs(
                o("WABackoffUtils").expBackoff(n, 12e4, 1e3, 0.1),
              );
              try {
                return (
                  await o("WAWebClearDanglingReceipts").clearDanglingReceipts(),
                  o("WALogger").LOG(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][utils] runReceiptCleanUpLoop: done.",
                      ])),
                  ),
                  e()
                );
              } catch (t) {
                return (
                  o("WALogger").LOG(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][utils] runReceiptCleanUpLoop failed ",
                        "",
                      ])),
                    t,
                  ),
                  n > 3
                    ? (o("WALogger").WARN(
                        d ||
                          (d = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume] runReceiptCleanUpLoop: gave up ",
                            " tries",
                          ])),
                        n,
                      ),
                      e())
                    : r
                );
              }
            },
            void 0,
          )
        : (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume][utils] runReceiptCleanUpLoop: offline skip",
              ])),
          ),
          Promise.resolve());
    }
    function k(e, t) {
      var n;
      (o("WALogger").LOG(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "[reload] refreshWindow: ",
            "",
          ])),
        e,
      ),
        o("WAWebOfflineSyncQplSession").OfflineSyncQpl.addAnnotations({
          string: { unload_reason: e },
        }),
        o("WAWebReloadReason").recordReloadReason(e, t),
        o("WAWebReloadCrashAnnotations").annotateCrashWithReloadReason(
          "refreshWindow: " + e,
        ),
        (n = window.location) == null || n.reload());
    }
    function I(e, t) {
      return (
        o("WALogger")
          .ERROR(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume] restoreDataFromStorage failed for ",
                "",
              ])),
            e,
          )
          .catching(r("getErrorSafe")(t))
          .verbose()
          .sendLogs("offline-resume-fatal-error-" + e, {
            sendLogsType:
              o("WALogger").SendLogsType.USER_FORCEFULLY_LOGGED_OUT_SAD,
          }),
        o("WAWebSocketLogoutJob").socketLogout(
          o("WAWebLogoutReasonConstants").LogoutReason.WebFailOfflineResume,
        ),
        !1
      );
    }
    async function T() {
      try {
        await D();
      } catch (e) {
        I("chats", e);
      }
    }
    async function D() {
      await o("WAWebOffdStorageUpdateOfflinePeerReceipts").updatePeerReceipts();
      try {
        await (S == null ? void 0 : S());
      } catch (e) {
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "[offline-resume][blocking] reconcileMetaAiUnreadCounts - ",
              "",
            ])),
          String(e),
        );
      }
    }
    async function x(e) {
      try {
        return (
          e.shouldUpdateReceipts === !0 && (await D()),
          await o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
            "restoreChatsAndMessages",
          ),
          o("WAWebBlocklistMigration").applyBlocklistV2Rules() &&
            (await o("WAWebBackendApi").frontendSendAndReceive(
              "restoreBlocklist",
            )),
          !0
        );
      } catch (e) {
        return I("chats", e);
      }
    }
    var $ = null,
      P = 0,
      N = !1;
    function M() {
      if (
        !(
          N ||
          $ != null ||
          o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd ||
          !o("WAWebUserPrefsHistorySync").getInitialHistorySyncComplete() ||
          !r("gkx")("20365")
        )
      ) {
        P++;
        var e = P;
        o("WAWebDbEncryptionKey")
          .DbEncKeyStore.waitForFinalDbMsgEncKey()
          .then(function () {
            if (e === P) {
              var t = o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
                "restoreGroupsAndContacts",
                { willRetryOnFailure: !0 },
              );
              (($ = t),
                t.catch(function (e) {
                  ($ === t && ($ = null),
                    o("WALogger")
                      .WARN(
                        f ||
                          (f = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume] groups and contacts restore at login failed",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("groups-contacts-restore-at-login-failed"));
                }));
            }
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume] start of the restore at login failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("groups-contacts-restore-at-login-start-failed");
          });
      }
    }
    function w() {
      ((N = !0), P++);
      var e = $;
      return e != null
        ? (($ = null),
          o(
            "WAWebWamOfflineResumeReporter",
          ).OfflineResumeReporter.qpl.addAnnotations({
            bool: { groups_contacts_restored_early: !0 },
          }),
          e.catch(function () {
            return o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
              "restoreGroupsAndContacts",
            );
          }))
        : o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
            "restoreGroupsAndContacts",
          );
    }
    async function A(e) {
      (o("WAWebPageLoadLogging").startPageLoadQplMeasure(
        "restoreDataFromStorage",
      ),
        o("WALogger").LOG(
          h ||
            (h = babelHelpers.taggedTemplateLiteralLoose([
              "[offline-resume] restoreDataFromStorage.",
            ])),
        ));
      var t = o("WAWebWorkerSafeBackendApi")
          .workerSafeSendAndReceive("restoreProfilePictures")
          .then(o("WAWebBoolFunc").returnTrue, function (e) {
            return I("profile-pictures", e);
          }),
        n = w().then(o("WAWebBoolFunc").returnTrue, function (e) {
          return I("groups-and-contacts", e);
        }),
        r = await Promise.all([x(e), n, t]);
      return (
        o("WAWebPageLoadLogging").endPageLoadQplMeasure(
          "restoreDataFromStorage",
        ),
        !r.includes(!1)
      );
    }
    async function F(e) {
      o("WAWebAppTracker").AppTracker.start(
        o("WAWebAppTracker").AppTrackerType.LoadMainScreen,
      );
      try {
        await o("WAWebPruneExpiredMessagesWithAddOns")
          .pruneExpiredMessagesWithAddOns()
          .catch(function (e) {
            throw (
              o("WALogger")
                .ERROR(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume] pruneExpiredMessagesWithAddOns failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              e
            );
          });
        var t;
        (n("cr:11133") != null && n("cr:11133")()
          ? (await o(
              "WAWebDbEncryptionKey",
            ).DbEncKeyStore.waitForFinalDbMsgEncKey(),
            B(),
            (t = await A(e).catch(function (e) {
              throw (
                o("WALogger")
                  .ERROR(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume] restoreDataFromStorage failed after entering MAIN",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("startup-restore-after-main-failed"),
                e
              );
            })),
            n("cr:18497") != null &&
              (await n("cr:18497").waitForResumeRelease()))
          : ((t = await A(e)), B()),
          o(
            "WAWebBackendEventBus",
          ).BackendEventBus.triggerOfflineProcessReady(),
          O(t),
          o("WALogger").LOG(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume] loadMainScreen complete",
              ])),
          ));
      } finally {
        o("WAWebAppTracker").AppTracker.stop(
          o("WAWebAppTracker").AppTrackerType.LoadMainScreen,
        );
      }
    }
    function O(e) {
      e &&
        o(
          "WAWebBackendEventBus",
        ).BackendEventBus.triggerMainScreenStorageRestored();
    }
    function B() {
      (o("WAWebBackendEventBus").BackendEventBus.triggerMainStreamModeReady(),
        o(
          "WAWebWamOfflineResumeReporter",
        ).OfflineResumeReporter.logMainScreenLoadT(),
        o("WAWebPushNotificationsOfflineBbApi").setMainStreamModeReadyT());
    }
    function W(e, t) {
      return (
        e + t > R.MAX_STANZA ||
        (e > R.MIN_MESSAGE && e + t > R.LIMIT_WITH_MESSAGE)
      );
    }
    ((l.clearOfflineSnapShot = L),
      (l.runReceiptCleanUpLoop = E),
      (l.refreshWindow = k),
      (l.updatePeerReceiptsAfterMainScreen = T),
      (l.startGroupsAndContactsRestoreAtLogin = M),
      (l.loadMainScreen = F),
      (l.exceedResumeWithOpenTabLimit = W));
  },
  98,
);
