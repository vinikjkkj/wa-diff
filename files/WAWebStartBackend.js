__d(
  "WAWebStartBackend",
  [
    "JSResourceForInteraction",
    "WABase64",
    "WAComms",
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WASocketCloseReason",
    "WAWebABPropsCache",
    "WAWebABPropsWamGlobals",
    "WAWebAdvDeviceInfoCheckJob",
    "WAWebAeaModuleLoadObserver",
    "WAWebAeaOnlineQueueTiming",
    "WAWebAeaRollout",
    "WAWebAfterReadSendingRollbackListener",
    "WAWebApiContact",
    "WAWebAuthAgentFeatureControlLifecycle",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBackendWorkerClient",
    "WAWebBackendWorkerInitState",
    "WAWebBackgroundSyncReporter",
    "WAWebBoolFunc",
    "WAWebBootstrapBizBroadcastCampaigns",
    "WAWebBootstrapOrgsWhenEnabled",
    "WAWebBootstrapPremiumMessages",
    "WAWebBuildConstants",
    "WAWebBusinessFolderKillSwitchListener",
    "WAWebCallsOnlyGating",
    "WAWebCartDbLidMigration",
    "WAWebClientPayloadLoginShared",
    "WAWebCoexStateSyncStartup",
    "WAWebCommonCTWADataSharing",
    "WAWebCommsConfig",
    "WAWebCommsGating",
    "WAWebCommsWorkerProxy",
    "WAWebCompanionRegUtils",
    "WAWebCrashlog",
    "WAWebCryptoEncKeyHelper",
    "WAWebCustomerManagerGating",
    "WAWebDBAfterReadSendingRollbackMigration",
    "WAWebDBCreateLidPnMappings",
    "WAWebDBFavoriteDatabaseMigrationToLid",
    "WAWebDBLabelAssociationDatabaseMigrationToLid",
    "WAWebDBPnhThreadMigrationToGeneralLid",
    "WAWebDbEncryptionKey",
    "WAWebDocumentHiddenTimer",
    "WAWebEnvironment",
    "WAWebEventsWaitForBbEvent",
    "WAWebEventsWaitForMain",
    "WAWebFeatureDetectionSwSupport",
    "WAWebFtsBackgroundPauseBridge",
    "WAWebFtsClient",
    "WAWebGetMessageCache",
    "WAWebGetReachoutTimelockJob",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebHandleSingleMsg",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebHistorySyncNotificationUtils",
    "WAWebHistorySyncProgress",
    "WAWebIdentityChangeApi",
    "WAWebIdentityChangeApiWorkerCompatible",
    "WAWebInboxFiltersGatingUtils",
    "WAWebIncompatibleAgentRequestsRejectTriggers",
    "WAWebInitBotGatingHelpers",
    "WAWebInitChatThreadLogging",
    "WAWebInitFavoritesFromStorage",
    "WAWebInitFromStorage",
    "WAWebInitWaitForEvents",
    "WAWebInitializeBots",
    "WAWebL10NCountryCodes",
    "WAWebL10NHelpers",
    "WAWebLabyrinthAddPeerPayloadCopy",
    "WAWebLaunchSocketUtils",
    "WAWebLazyPersistedQueue",
    "WAWebLid1x1MigrationManager",
    "WAWebLocalStorage",
    "WAWebLogoutReason",
    "WAWebLogoutReasonConstants",
    "WAWebMediaHosts",
    "WAWebMessageInsertDebugPlaceholder",
    "WAWebMessageInsertDebugPlaceholderWorkerCompatible",
    "WAWebMessageProcessorCache",
    "WAWebMetaAiBotSessionCleanupJob",
    "WAWebMmSignalSharingExpirationWindowUtils",
    "WAWebMobilePlatforms",
    "WAWebModelStorage",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterRestoreMetadataWithLoadingStage",
    "WAWebOffdStorage",
    "WAWebOfflineHandler",
    "WAWebOfflineResumeHandshakeLogging",
    "WAWebOfflineResumeMainThread",
    "WAWebOfflineResumeMsgProcessReporter",
    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
    "WAWebOfflineResumeUtils",
    "WAWebOfflineSyncQplSession",
    "WAWebPageLoadLogging",
    "WAWebPairingAvailabilityCount",
    "WAWebPassiveModeManager",
    "WAWebPrefetchMetaOnePromoEligibility",
    "WAWebPrimaryFeatures",
    "WAWebPrimaryVersion",
    "WAWebPushNotificationsGatingUtils",
    "WAWebRegisterPassiveTasks",
    "WAWebRestoreSharableEventsWhenEnabled",
    "WAWebSWBus",
    "WAWebSWBusActions",
    "WAWebSignalSessionCleanupJob",
    "WAWebSignalStoreApi",
    "WAWebSocketModel",
    "WAWebStartBackendLoginListeners",
    "WAWebStartNewsletterAdminProfileHydrationWhenEnabled",
    "WAWebStartPersistedJobs",
    "WAWebStartWorkerWamReplay",
    "WAWebStoreSpecialAbProps",
    "WAWebStreamModel",
    "WAWebSubscriptions",
    "WAWebSyncBootstrap",
    "WAWebSyncContactsJob",
    "WAWebSyncd",
    "WAWebSyncdConst",
    "WAWebSyncdCoreApi",
    "WAWebSyncdOrphan",
    "WAWebSyncdOrphanWorkerCompatible",
    "WAWebTasksDefinitions",
    "WAWebTos",
    "WAWebUpdateMmSignalSharingExpirationWindowWorkerCompatible",
    "WAWebUserPrefsAppStateSync",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsHistorySync",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsLocales",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsMultiDevice",
    "WAWebUserPrefsNotifications",
    "WAWebUserPrefsWorkerCompatibleMainThread",
    "WAWebUserUtils",
    "WAWebWaitForInitialChatsSynced",
    "WAWebWamGlobals",
    "WAWebWamOfflineResumeReporter",
    "WAWebWindowsHybridBridgeInitiator",
    "WAWebWorkerSafeBackendApi",
    "WAWebWorkerStorage",
    "cr:10195",
    "cr:10196",
    "cr:17219",
    "cr:19083",
    "cr:21431",
    "cr:27562",
    "cr:32375",
    "cr:34874",
    "cr:37719",
    "cr:37961",
    "getErrorSafe",
    "justknobx",
    "requireDeferred",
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
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M = r("requireDeferred")("WAWebBootstrapNewsletter").__setRef(
        "WAWebStartBackend",
      ),
      w = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "OfflineResumeTiming",
        function () {
          return n("cr:34874");
        },
      ),
      A = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "StallActivity",
        function () {
          return n("cr:37719");
        },
      );
    function F() {
      var e;
      return (e = n("cr:27562")) != null ? e : n("cr:32375");
    }
    var O = 6e4,
      B = !1;
    function W() {
      (r("WAWebSyncBootstrap").setupHistorySyncJobQuotaOverride(),
        o("WAWebBackendEventBus").BackendEventBus.onStorageInitializationError(
          async function () {
            (!o("WAWebUserPrefsMultiDevice").isRegistered() &&
              o("WAWebLogoutReason").getPrevLogoutReasonCode() ===
                o("WAWebLogoutReasonConstants").LOGOUT_REASON_CODE
                  .CLIENT_FATAL) ||
              (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "storage initialization error, logging out",
                  ])),
              ),
              await o("WAWebSocketModel").Socket.clearCredentialsAndStoredData(
                o("WAWebLogoutReasonConstants").LogoutReason
                  .WebFailStorageInitialization,
                null,
                "storage_init_failure",
              ),
              o("WAWebStartBackendLoginListeners").handleStorageInitError());
          },
        ),
        o("WAWebOfflineResumeHandshakeLogging").setImpl(
          o("WAWebWamOfflineResumeReporter").OfflineResumeReporter,
        ));
      var t = w();
      (t != null &&
        o(
          "WAWebWamOfflineResumeReporter",
        ).OfflineResumeReporter.setProcessCompleteFieldsProvider(
          t.addAeaOfflineResumeTiming,
        ),
        o("WAWebBackendEventBus").BackendEventBus.onOpenSocketStream(
          function () {
            (o("WAWebUserPrefsGeneral").incrementLoginCounter(),
              o(
                "WAWebClientPayloadLoginShared",
              ).incrementSuccessfulLoginCounter(),
              o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd &&
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.resetEvent(),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logSocketConnectT());
          },
        ),
        o("WAWebBackendEventBus").BackendEventBus.onSocketStreamDisconnected(
          function (e) {
            o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markSocketClosed(
              e != null ? e : o("WASocketCloseReason").CommsCloseReason.Unknown,
            );
          },
        ),
        o("WAWebBackendEventBus").BackendEventBus.onceOfflineDeliveryEnd(
          async function () {
            try {
              (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[StartBackend]: start initial setup",
                  ])),
              ),
                await ee(),
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[StartBackend]: complete initial setup",
                    ])),
                ));
            } catch (e) {
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[StartBackend] initial setup failed:",
                  ])),
              );
            }
          },
        ),
        o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryEnd(
          o("WAWebGroupRootKeyEntryPoints").replayPendingGroupProtocolRetries,
        ),
        o(
          "WAWebMetaAiBotSessionCleanupJob",
        ).registerMetaAiBotSessionCleanupOnResume(),
        o(
          "WAWebIncompatibleAgentRequestsRejectTriggers",
        ).registerIncompatibleAgentRequestRejectsOnResume(),
        o("WAWebBackendEventBus").BackendEventBus.onOpenSocketStream(
          function () {
            var e;
            (o(
              "WAWebLabyrinthAddPeerPayloadCopy",
            ).deleteAddPeerPayloadCopyWhileOnboardingOff(),
              (e = q()) == null || e.runLabyrinthCompanionOnboarding());
          },
        ),
        (B = !0));
    }
    function q() {
      return n("cr:19083");
    }
    function U() {
      o("WAWebCommonCTWADataSharing").fetchDataSharingSettingAndUpdateModel();
    }
    function V(e) {
      o("WAWebBackendApi").frontendFireAndForget("updatePushManager", {
        afterPairing: e,
      });
    }
    async function H() {
      o("WAWebPageLoadLogging").startPageLoadQplMeasure("startBackend");
      var e = await G();
      return (
        o("WAWebPageLoadLogging").endPageLoadQplMeasure("startBackend"),
        e
      );
    }
    async function G() {
      var e;
      (o(
        "WAWebUserPrefsWorkerCompatibleMainThread",
      ).initializeUserPrefsWorkerCompatibleMainThread(),
        B || W());
      var t = await o(
        "WAWebSignalStoreApi",
      ).waSignalStore.getRegistrationInfo();
      if (!t) {
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "startBackendRegistered: chatd user not registered",
            ])),
        );
        return;
      }
      var a = z();
      (o("WAWebBackendWorkerInitState").startWorkerInitDataTimeout(),
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[startBackend]: connected as ",
              "",
            ])),
          o("WAWebUserUtils").getMeDeviceLidOrThrow(),
        ),
        o("WAWebAeaRollout").isAeaEnforcementEnabled());
      var i = A();
      if (
        (i == null || i.startAeaStallActivityCounters(),
        o("WAWebAeaOnlineQueueTiming").startAeaOnlineQueueTiming(i != null, a),
        (e = F()) == null || e.startAeaEarlyStallSource(i != null, a),
        n("cr:21431") == null || n("cr:21431").startLabyrinthShadowTriggers(),
        r("WAWebEnvironment").isWindows)
      ) {
        var l =
          r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(
                o("WAWebUserPrefsKeys").KEYS.WINDOWS_PENDING_CLIENT_KEY_SETUP,
              );
        if (l != null) {
          var s,
            u,
            c = o("WAWebUserPrefsMultiDevice").getNoiseInfo(),
            y = c == null || (s = c.staticKeyPair) == null ? void 0 : s.privKey,
            C = y != null ? o("WABase64").encodeB64(y) : "";
          (await (n("cr:17219") == null ||
          (u = n("cr:17219").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator").WAWebStartBackend,
          )) == null ||
          (u = u.getClientKeyBridge()) == null
            ? void 0
            : u.setClientKey(C)),
            await o("WAWebFtsClient").ftsClient.initExternalStorage(),
            r("WAWebLocalStorage") == null ||
              r("WAWebLocalStorage").removeItem(
                o("WAWebUserPrefsKeys").KEYS.WINDOWS_PENDING_CLIENT_KEY_SETUP,
              ));
        }
      }
      try {
        (await o("WAWebApiContact").warmUpAllLidPnMappings(),
          await o("WAPromiseTimeout").promiseTimeout(
            o("WAWebModelStorage").initialize(),
            20 * 1e3,
          ),
          await o("WAPromiseTimeout").promiseTimeout(
            o("WAWebOffdStorage").initialize(),
            20 * 1e3,
          ),
          o("WAWebCrashlog").registerCrashlogUploadIsUserInExternalBetaFunction(
            o("WAWebUserPrefsGeneral").getWhatsAppWebExternalBetaJoinedIdb,
          ));
      } catch (e) {
        o(
          "WAWebBackendEventBus",
        ).BackendEventBus.triggerStorageInitializationError(e);
      }
      (o("WAWebInitWaitForEvents").initOfflineResumeWaitForEvents(),
        re(),
        o(
          "WAWebWamOfflineResumeReporter",
        ).OfflineResumeReporter.setLastPushCompleteTimestamp());
      var b = ie();
      (o("WAWebPrimaryFeatures").loadPrimaryFeatures(),
        o("WAWebPrimaryVersion")
          .maybeBackfillStoredPrimaryCurrentVersion()
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "primary version: failed to backfill the stored primary version",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("primary-version-backfill-failed");
          }),
        o("WAWebMediaHosts").mediaHosts.maybeLoadMediaConnFromStorage());
      var v = o("WAWebUserPrefsHistorySync").getInitialHistorySyncComplete();
      if (
        (!v &&
          !o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled() &&
          (o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "initial chats not synced, will delay processing non-peer stanzas",
              ])),
          ),
          o("WAWebWaitForInitialChatsSynced").initWaitForInitialChatsSynced()),
        await le(b),
        await ce(),
        J(),
        o("WAWebABPropsWamGlobals").setAbPropDependingGlobalWamAttributes(),
        o("WAWebBootstrapOrgsWhenEnabled").bootstrapOrgsWhenEnabled(),
        o(
          "WAWebRestoreSharableEventsWhenEnabled",
        ).restoreSharableEventsWhenEnabled(),
        o("WAWebL10NHelpers").isLocalLanguageOverrideEnabled() &&
          (await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
            o("WAWebUserPrefsKeys").KEYS.LANG_FROM_USER,
            o("WAWebUserPrefsLocales").getUserLangPref() || "en",
          )),
        await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
          o("WAWebUserPrefsKeys").KEYS.LANG_FROM_PHONE,
          o("WAWebUserPrefsLocales").getPhoneLangPref() || "en",
        ),
        o("WAWebBackendApi").frontendFireAndForget(
          "restoreTimeSpentSession",
          {},
        ),
        o("WAWebMobilePlatforms").isSMB() &&
          o("WAWebBootstrapBizBroadcastCampaigns")
            .bootstrapBizBroadcastCampaigns()
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "[bb:bootstrap] failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("bb-bootstrap-failed");
            }),
        o("WAWebMobilePlatforms").isSMB() &&
          o(
            "WAWebAuthAgentFeatureControlLifecycle",
          ).startAuthAgentFeatureControlLifecycle(),
        await o("WAWebInitChatThreadLogging").initChatThreadLogging(),
        await o("WAWebStartPersistedJobs").startPersistedJobs(),
        o("WAWebOfflineResumeMainThread").setupMainThreadResume(
          o("WAWebOfflineHandler").OfflineMessageHandler,
        ),
        o("WAWebBuildConstants").WINDOWS_OFFLINE)
      ) {
        var S,
          R = await (n("cr:17219") == null ||
          (S = n("cr:17219").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator").WAWebStartBackend,
          )) == null ||
          (S = S.serverEncKeySaltBridge) == null
            ? void 0
            : S.getServerEncKeySalt());
        if (R == null)
          o("WALogger").ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[_startBackend] encodedServerEncKeySalt is not available",
              ])),
          );
        else {
          var L = new TextDecoder(),
            E = o("WABase64").decodeB64(R),
            k = L.decode(E);
          (await o(
            "WAWebDbEncryptionKey",
          ).DbEncKeyStore.generateFinalDbEncryptionAndFtsKey(k),
            await o(
              "WAWebCryptoEncKeyHelper",
            ).generateFinalDbEncryptionAndFtsKeyForInvoker(k));
        }
        (o("WAWebBackendEventBus").BackendEventBus.triggerOfflineDeliveryEnd(),
          await o(
            "WAWebDbEncryptionKey",
          ).DbEncKeyStore.waitForFinalDbMsgEncKey(),
          o("WAWebOfflineResumeUtils").loadMainScreen({}));
      } else
        (await o("WAComms").startHandlingRequests(),
          self.setTimeout(j, O),
          await o(
            "WAWebDbEncryptionKey",
          ).DbEncKeyStore.waitForFinalDbMsgEncKey());
      (Q() && o("WAWebLazyPersistedQueue").schedulePersistedQueuesPreload(),
        o(
          "WAWebLid1x1MigrationManager",
        ).ThreadMigrationManager.addDependentMigrationTask(
          o("WAWebDBFavoriteDatabaseMigrationToLid")
            .migrateFavoritesDatabaseToLid,
        ),
        o(
          "WAWebLid1x1MigrationManager",
        ).ThreadMigrationManager.addDependentMigrationTask(
          o("WAWebDBLabelAssociationDatabaseMigrationToLid")
            .migrateLabelAssociationsDatabaseToLid,
        ),
        o(
          "WAWebLid1x1MigrationManager",
        ).ThreadMigrationManager.addDependentMigrationTask(
          o("WAWebCartDbLidMigration").migrateCartDbLid,
        ),
        o(
          "WAWebLid1x1MigrationManager",
        ).ThreadMigrationManager.addDependentMigrationTask(
          o("WAWebDBPnhThreadMigrationToGeneralLid")
            .migratePhoneNumberHidingThreadsToGeneralLid,
        ),
        o(
          "WAWebLid1x1MigrationManager",
        ).ThreadMigrationManager.addDependentMigrationTask(
          o("WAWebDBAfterReadSendingRollbackMigration")
            .migrateAfterReadSendingRollback,
        ),
        o(
          "WAWebAfterReadSendingRollbackListener",
        ).registerAfterReadSendingRollbackListener(),
        o(
          "WAWebBusinessFolderKillSwitchListener",
        ).registerBusinessFolderKillSwitchListener(),
        await o(
          "WAWebLid1x1MigrationManager",
        ).ThreadMigrationManager.executeMigrationIfNeeded(),
        await o(
          "WAWebPassiveModeManager",
        ).PassiveTaskManager.waitForPassiveTaskEnd(),
        await o("WAWebSyncdCoreApi").initialize());
      var I = !(await r("WAWebSyncBootstrap").isCriticalDataSynced());
      (o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
        syncd_critical_bootstrap_needed: I,
      }),
        I
          ? await r("WAWebSyncBootstrap").syncCriticalData()
          : o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[bootstrap] need to sync critical data: false",
                ])),
            ),
        o("WAWebBackendApi").frontendFireAndForget(
          "handleDeferredMessages",
          {},
        ),
        o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled() ||
          (await Z(),
          o("WAWebCustomerManagerGating").customerManagerEnabled() &&
            o("WAWebBackendApi").frontendFireAndForget(
              "startServerLeadStageRepull",
              {},
            )),
        await o("WAWebBackendApi").frontendSendAndReceive("initializePME", {}),
        o("WAWebSubscriptions").runSubscriptionsManager(),
        K(),
        o(
          "WAWebPrefetchMetaOnePromoEligibility",
        ).prefetchMetaOnePromoEligibility(),
        V(a),
        o("WAWebBackendApi").frontendFireAndForget(
          "updatePeriodicBackgroundSyncRegistration",
          {},
        ),
        U(),
        o("WAWebInitBotGatingHelpers")
          .initBotGatingHelpers()
          .then(o("WAWebInitializeBots").initializeBots)
          .finally(function () {
            return o("WAWebTos").TosManager.run();
          }),
        o("WAWebStoreSpecialAbProps").storeSpecialAbProps(),
        o("WAComms").startHandlingRequests());
    }
    function z() {
      var e = o("WAWebCompanionRegUtils").takePairingForPushCount();
      return (
        e &&
          o("WAWebPairingAvailabilityCount").countAvailabilityAfterPairing(
            o("WAWebStreamModel").Stream.available,
          ),
        e
      );
    }
    function j() {
      if (
        !(
          o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd ||
          o(
            "WAWebOfflineHandler",
          ).OfflineMessageHandler.hasReceivedOfflinePreviewIb()
        )
      ) {
        var e = o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.getMsSinceOfflineIb();
        o("WALogger")
          .WARN(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "[startBackend] offline delivery not ended ",
                "ms after handling requests without an offline preview IB (msSinceOfflineIb=",
                ", mainStreamReady=",
                ", socketState=",
                ", commsInWorker=",
                ")",
              ])),
            O,
            e != null ? e : "none",
            o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd,
            o("WAWebBackendEventBus").BackendEventBus.socketState,
            o("WAWebCommsGating").isCommsInWorker(),
          )
          .sendLogs("offline-delivery-end-fallback-timer");
      }
    }
    async function K() {
      if (o("WAWebMobilePlatforms").isSMB())
        try {
          var e = await r("JSResourceForInteraction")(
              "WAWebFetchSubscriptionEntryPoints",
            )
              .__setRef("WAWebStartBackend")
              .load(),
            t = e.fetchSubscriptionEntryPoints;
          await t();
        } catch (e) {
          o("WALogger")
            .WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "Subscription entry point prefetch failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("subscription-entry-points-prefetch-failed");
        }
    }
    function Q() {
      var e = o("WAWebUserPrefsHistorySync").getHistorySyncStatus(),
        t =
          (e == null ? void 0 : e.fullCompleted) === !0 ||
          (e == null ? void 0 : e.recentCompleted) === !0;
      return o("WAWebUserPrefsAppStateSync").getAllCriticalDataSynced() && t;
    }
    async function X(e) {
      (e === void 0 && (e = { passive: !1, pull: !0 }),
        o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
          comms_hidden_at_start: document.hidden,
        }));
      var t = o("WAWebDocumentHiddenTimer").startDocumentHiddenTimer();
      try {
        await Y(e);
      } finally {
        o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
          comms_hidden_ms: t(),
        });
      }
    }
    async function Y(e) {
      o("WAWebPageLoadLogging").startPageLoadQplMeasure("startWebComms");
      var t = o("WAWebCommsConfig").getCommsConfig(e);
      (o("WAWebPageLoadLogging").startPageLoadQplMeasure("waitForMain"),
        await o("WAWebEventsWaitForMain").waitForMain(),
        o("WAWebPageLoadLogging").endPageLoadQplMeasure("waitForMain"));
      var n = !o("WAWebBuildConstants").WINDOWS_OFFLINE;
      o("WAWebCommsWorkerProxy").setStartCommsArgs({
        passive: e == null ? void 0 : e.passive,
        pull: e == null ? void 0 : e.pull,
      });
      var r = o("WAWebCommsGating").isCommsInWorker(),
        a = o("WAWebABPropsCache").getABPropExpoKey(
          "waweb_comms_in_backend_worker",
        );
      if (
        (o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
          comms_in_worker: r,
          comms_in_worker_expo_key: a != null ? a : void 0,
        }),
        o("WAWebOfflineSyncQplSession").OfflineSyncQpl.setCommsInWorkerExpoKey(
          a,
        ),
        r)
      ) {
        o("WAWebPageLoadLogging").startPageLoadQplMeasure(
          "getBackendWorkerBridge",
        );
        var i = await o("WAWebBackendWorkerClient").getBackendWorkerBridge();
        (o("WAWebPageLoadLogging").endPageLoadQplMeasure(
          "getBackendWorkerBridge",
        ),
          o("WAComms").setCommsFactory(function () {
            return o("WAWebCommsWorkerProxy").createCommsWorkerProxy(i, n);
          }));
      }
      (o("WAWebLaunchSocketUtils").startCommsWithLocalStanzaHandler(t, n && !r),
        n &&
          (o("WAWebPageLoadLogging").startPageLoadQplMeasure(
            "waitForConnection",
          ),
          await o("WAComms").waitForConnection(),
          o("WAWebPageLoadLogging").endPageLoadQplMeasure("waitForConnection")),
        o("WAWebPageLoadLogging").endPageLoadQplMeasure("startWebComms"));
    }
    function J() {
      var e,
        t =
          (e = o("WAWebUserPrefsMeUser").getMaybeMePnUser()) == null
            ? void 0
            : e.user;
      t != null &&
        o("WAWebWamGlobals").Global.set({
          psCountryCode: o("WAWebL10NCountryCodes").getCountryShortcodeByPhone(
            t,
          ),
        });
    }
    async function Z() {
      var e;
      ((e = o("WAWebBackendApi")).frontendFireAndForget(
        "applyContactBusinessProps",
        {},
      ),
        e.frontendFireAndForget("restoreLabels", {}),
        e.frontendFireAndForget("restoreQuickReplies", {}),
        e.frontendFireAndForget("restoreLabelAssociations", {}),
        e.frontendFireAndForget("restoreCarts", {}),
        o("WAWebBootstrapPremiumMessages").restorePremiumMessages(),
        o("WAWebBootstrapPremiumMessages").bindPremiumMessageListeners(),
        e.frontendFireAndForget("restoreDataSharing3pdLid", {}),
        o("WAWebCoexStateSyncStartup")
          .startCoexStateSyncIfHosted()
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "startCoexStateSyncIfHosted: failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("coex-state-sync-startup-failed");
          }),
        await e.frontendSendAndReceive("restoreArchiveV2Settings", {}),
        await e.frontendSendAndReceive("initializeAgentLog", {}),
        e.frontendFireAndForget("checkOrphanAssignments", {}),
        e.frontendFireAndForget("restoreChatAssignments", {}));
    }
    async function ee() {
      if (
        (o("WAWebDBCreateLidPnMappings").flushLidPnMappingsToDb(),
        o("WAWebUserPrefsNotifications").migrateNotificationClickedOnce(),
        o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled())
      ) {
        (o("WAWebTasksDefinitions").registerTasks(),
          await o("WAWebSyncContactsJob").runSyncDirtyContactsJob(),
          o("WAWebInboxFiltersGatingUtils").inboxFavoritesEnabled() &&
            o("WAWebInitFavoritesFromStorage").restoreFavorites(),
          o("WAWebSyncd").markCollectionsForSync([
            o("WAWebSyncdConst").CollectionName.Regular,
            o("WAWebSyncdConst").CollectionName.RegularLow,
            o("WAWebSyncdConst").CollectionName.RegularHigh,
          ]));
        return;
      }
      (o("WALogger").LOG(
        v ||
          (v = babelHelpers.taggedTemplateLiteralLoose([
            "[history sync][continueProgressiveHistorySyncProcessingV2] start backend",
          ])),
      ),
        r("WAWebSyncBootstrap").continueProgressiveHistorySyncProcessingV2(
          o("WAWebHistorySyncNotificationUtils").HistorySyncScheduleSource
            .BackendStart,
        ),
        o("WALogger").LOG(
          S ||
            (S = babelHelpers.taggedTemplateLiteralLoose([
              "init worker: startIndexer from initialSetup",
            ])),
        ),
        o("WAWebFtsClient")
          .ftsClient.startIndexer()
          .catch(function (e) {
            o("WALogger").WARN(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "init worker: error while calling startIndexer from initialSetup: ",
                  "",
                ])),
              e,
            );
          }),
        o("WAWebFtsBackgroundPauseBridge").setupFtsBackgroundPause(),
        o(
          "WAWebStartNewsletterAdminProfileHydrationWhenEnabled",
        ).startNewsletterAdminProfileHydrationWhenEnabled());
      var e = Promise.resolve();
      (o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled()
        ? (e = oe()
            .then(function () {
              (o("WAWebBackendApi").frontendFireAndForget(
                "clearStatusForRemovedContact",
                { isStartupSync: !0 },
              ),
                o("WAWebUserPrefsMultiDevice").getNewsletterWasBootstrapped() &&
                  o(
                    "WAWebNewsletterGatingUtils",
                  ).isNewsletterStatusReceiverEnabled() &&
                  o("WAWebBackendApi").frontendFireAndForget(
                    "fillSubscribedStatusGaps",
                    {},
                  ));
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  L ||
                    (L = babelHelpers.taggedTemplateLiteralLoose([
                      "newsletter startup status cleanup failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }))
        : o("WAWebBackendApi").frontendFireAndForget(
            "clearStatusForRemovedContact",
            { isStartupSync: !0 },
          ),
        o("WAWebUserPrefsAppStateSync").getAllCriticalDataSynced() &&
          e.then(te),
        o("WAWebTasksDefinitions").registerTasks(),
        o("WAWebSignalSessionCleanupJob").cleanupCorruptedSignalSessions(),
        o(
          "WAWebPushNotificationsGatingUtils",
        ).canSupportOfflineNotifications() &&
          (o(
            "WAWebBackgroundSyncReporter",
          ).setPushNotificationInteractionStatus(),
          o("WAWebStartWorkerWamReplay").startWorkerWamReplay()),
        await o("WAWebSyncContactsJob").runSyncDirtyContactsJob(),
        o("WAWebBackendApi").frontendFireAndForget("restoreRecentStickers", {}),
        o("WAWebBackendApi").frontendFireAndForget(
          "restoreFavoriteStickers",
          {},
        ),
        o("WAWebAdvDeviceInfoCheckJob").scheduleAdvDeviceInfoCheck(),
        o("WAWebBackendApi").frontendFireAndForget(
          "restoreCommunityActivity",
          {},
        ),
        o("WAWebHistorySyncProgress").updateHistorySyncProgressModel(),
        o("WAWebInitFromStorage").restoreMediaUploadResult(),
        o("WAWebBackendApi").frontendFireAndForget("restoreCustomerData", {}),
        o("WAWebBackendApi").frontendFireAndForget(
          "restoreUnjoinedSubgroups",
          {},
        ),
        o("WAWebInitFromStorage").restoreAccountLinkingSettings(),
        o("WAWebInitFromStorage").restoreCrosspostAutoShareSettings(),
        o("WAWebInboxFiltersGatingUtils").inboxFavoritesEnabled() &&
          o("WAWebInitFavoritesFromStorage").restoreFavorites(),
        o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
          "restoreCTWASuggestions",
        ),
        o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
          "loadQuickPromotions",
          { trigger: "app-launch" },
        ),
        o("WAWebMobilePlatforms").isSMB() &&
          r("JSResourceForInteraction")(
            "WAWebPrefetchBizBroadcastEntrypointEligibility",
          )
            .__setRef("WAWebStartBackend")
            .load()
            .then(function (e) {
              var t = e.prefetchBizBroadcastEntrypointEligibility;
              return t();
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  E ||
                    (E = babelHelpers.taggedTemplateLiteralLoose([
                      "[BB Pro] Eligibility prefetch module failed to load",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("bb-pro-eligibility-prefetch-load-failed");
            }),
        o("WAWebMobilePlatforms").isSMB() &&
          o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
            "fetchBizAiWebDataDownloadsGate",
            { trigger: "app-launch" },
          ),
        o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
          "fetchBizAiResponseSettingsV2Gate",
          { trigger: "app-launch" },
        ),
        o("WAWebGetReachoutTimelockJob").fetchReachoutTimelock());
    }
    function te() {
      return M.load()
        .then(async function (e) {
          var t = e.bootstrapNewsletterBackend;
          await t();
        })
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "[StartBackend] channels bootstrap retry failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("newsletter-bootstrap-retry-failed");
        });
    }
    var ne = null;
    function re() {
      ((ne = null),
        r("justknobx")._("9033") &&
          r("WAWebEventsWaitForBbEvent")(
            o("WAWebBackendEventBus").BackendEventBus,
            o("WAWebBackendEventBus").BackendEvent.MAIN_SCREEN_STORAGE_RESTORED,
          )
            .then(function () {
              if (
                o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
                !o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled()
              )
                return ae();
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  I ||
                    (I = babelHelpers.taggedTemplateLiteralLoose([
                      "newsletter metadata restore scheduling failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("newsletter-metadata-restore-scheduling-failed");
            }));
    }
    async function oe() {
      var e = ne;
      (e != null && (await e)) || (await ae());
    }
    function ae() {
      return (
        ne == null &&
          (ne = o("WAWebNewsletterRestoreMetadataWithLoadingStage")
            .restoreNewsletterMetadataWithLoadingStage()
            .then(o("WAWebBoolFunc").returnTrue)
            .catch(function (e) {
              return (
                (ne = null),
                o("WALogger")
                  .WARN(
                    T ||
                      (T = babelHelpers.taggedTemplateLiteralLoose([
                        "restoreNewsletterMetadata failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e)),
                !1
              );
            })),
        ne
      );
    }
    async function ie() {
      var e = null;
      if (
        o(
          "WAWebPushNotificationsGatingUtils",
        ).canSupportOfflineNotifications() &&
        r("WAWebFeatureDetectionSwSupport").supported
      ) {
        var t, n;
        if ((t = window.navigator.serviceWorker) != null && t.controller)
          try {
            await r("WAWebSWBus").request(
              window.navigator.serviceWorker.controller,
              r("WAWebSWBusActions").STOP_COMMS,
            );
          } catch (t) {
            (o("WALogger").WARN(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] Failed to request stopComms for service worker, error: ",
                  "",
                ])),
              t,
            ),
              (e = r("getErrorSafe")(t)));
          }
        (n = window.navigator.serviceWorker) == null ||
          (n = n.ready) == null ||
          n
            .then(async function (e) {
              var t,
                n =
                  (t = await (e == null || e.getNotifications == null
                    ? void 0
                    : e.getNotifications())) != null
                    ? t
                    : [];
              n.forEach(function (e) {
                return e.close();
              });
            })
            .catch(function (e) {
              o("WALogger").WARN(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "[push-notification] Failed to close existing notifications, error: ",
                    "",
                  ])),
                e,
              );
            });
      }
      return e;
    }
    async function le(e) {
      try {
        await o("WAPromiseTimeout").promiseTimeout(
          se(e),
          r("WAWebSWBus").REQUEST_REPLY_WAIT_MS,
        );
      } catch (e) {
        if (e instanceof o("WACustomError").TimeoutError) {
          o("WALogger").WARN(
            $ ||
              ($ = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] start comms before the service worker push treatment handoff finished",
              ])),
          );
          return;
        }
        o("WALogger")
          .ERROR(
            P ||
              (P = babelHelpers.taggedTemplateLiteralLoose([
                "[push-notification] stopping the service worker push handler failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("sw-push-treatment-handoff-failed");
      }
    }
    async function se(e) {
      var t;
      if (
        !(
          ((t = window.navigator.serviceWorker) == null
            ? void 0
            : t.controller) == null || !(await ue())
        )
      ) {
        var n = await e;
        if (n != null) throw n;
      }
    }
    async function ue() {
      try {
        return await o("WAWebWorkerStorage").hasPushOfflineResumeTreatment();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              N ||
                (N = babelHelpers.taggedTemplateLiteralLoose([
                  "[push-notification] failed to read the offline resume treatment",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("sw-push-treatment-marker-read-failed"),
          !1
        );
      }
    }
    async function ce() {
      var e = { pull: !0 };
      (o("WAWebGetMessageCache").setMessageCache(
        o("WAWebMessageProcessorCache").messageProcessorCache,
      ),
        await o("WAWebRegisterPassiveTasks").registerPassiveTaskForStartUp(),
        o("WAWebHandleSingleMsgWorkerCompatible").setInstance(
          o("WAWebHandleSingleMsg").handleSingleMsgImpl,
        ),
        o(
          "WAWebUpdateMmSignalSharingExpirationWindowWorkerCompatible",
        ).setInstance(
          o("WAWebMmSignalSharingExpirationWindowUtils")
            .updateMmSignalSharingExpirationWindowImpl,
        ),
        o("WAWebSyncdOrphanWorkerCompatible").setInstance(
          o("WAWebSyncdOrphan").checkOrphanMutations,
        ),
        o("WAWebMessageInsertDebugPlaceholderWorkerCompatible").setInstance(
          o("WAWebMessageInsertDebugPlaceholder").maybeInsertDebugPlaceholder,
        ),
        o("WAWebIdentityChangeApiWorkerCompatible").setInstance({
          handleNewIdentity: o("WAWebIdentityChangeApi").handleNewIdentityImpl,
          clearDeviceRecordForIdentityChange: o("WAWebIdentityChangeApi")
            .clearDeviceRecordForIdentityChangeImpl,
        }),
        o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible").setInstance(
          o("WAWebOfflineResumeMsgProcessReporter").msgProcessReporter,
        ),
        await X(e));
    }
    ((l.setupStartBackendListeners = W),
      (l.requestPushManagerUpdate = V),
      (l.startBackend = H),
      (l.startWebComms = X));
  },
  98,
);
