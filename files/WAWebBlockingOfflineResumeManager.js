__d(
  "WAWebBlockingOfflineResumeManager",
  [
    "WALogger",
    "WAShiftTimer",
    "WAWebApiPendingDeviceSync",
    "WAWebAppTracker",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBrokerGlobalAppState",
    "WAWebChatThreadLogging",
    "WAWebHandleMsgTypes",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebJSHaltDetector",
    "WAWebMessageQueue",
    "WAWebMessageQueueImpl",
    "WAWebOfflineResumeConst",
    "WAWebOfflineResumeTypes",
    "WAWebOfflineResumeUtils",
    "WAWebOfflineSyncQplSession",
    "WAWebOneQueue",
    "WAWebOneQueueConnectionAbortGuard",
    "WAWebPageLoadLogging",
    "WAWebSignalProtocolStore",
    "WAWebThreadMetadata",
    "WAWebUserPrefsGeneral",
    "WAWebWamEnumWebcScenarioType",
    "WAWebWamMemoryStat",
    "WAWebWamOfflineResumeReporter",
    "WAWebWorkerSafeBackendApi",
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
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T = (function () {
        function t() {
          var e = this;
          ((this.$7 = null),
            (this.$8 = new (o("WAShiftTimer").ShiftTimer)(function () {
              (o("WAWebBackendApi").frontendFireAndForget(
                "triggerOfflineProgressUpdateFromBridge",
                {},
              ),
                e.$8.onOrAfter(o("WAWebOfflineResumeConst").UI_UPDATE_TIME_MS));
            })),
            (this.resumeType = o(
              "WAWebOfflineResumeTypes",
            ).ResumeType.Blocking),
            (this.$11 = !1),
            (this.$12 = new (o(
              "WAWebOneQueueConnectionAbortGuard",
            ).OneQueueConnectionAbortGuard)(
              function () {
                ((e.$1 === o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE ||
                  e.$1 ===
                    o("WAWebOfflineResumeConst").ResumeStatus
                      .RESUME_ON_RESTART ||
                  e.$1 ===
                    o("WAWebOfflineResumeConst").ResumeStatus
                      .RESUME_WITH_OPEN_TAB) &&
                  e.$13(o("WAWebOfflineResumeConst").ResumeStatus.INIT),
                  e.$7 == null &&
                    e.$14(Math.max(e.offlineMessagePreviewCounter, 0), 0));
              },
              function () {
                return (
                  e.$1 ===
                    o("WAWebOfflineResumeConst").ResumeStatus
                      .RESUME_WITH_OPEN_TAB ||
                  e.$1 === o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE
                );
              },
            )),
            this.$10());
        }
        var n = t.prototype;
        return (
          (n.$10 = function () {
            ((this.offlineMessagePreviewCounter = -1),
              (this.$2 = 0),
              (this.$3 = 0),
              (this.$4 = !1),
              (this.$5 = null),
              (this.$1 = o("WAWebOfflineResumeConst").ResumeStatus.INIT));
          }),
          (n.$13 = function (n) {
            (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume][blocking] offline resume stage: ",
                  " -> ",
                  "",
                ])),
              this.$1,
              n,
            ),
              (this.$1 = n));
          }),
          (n.setStatus_TESTONLY = function (t) {
            (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume][blocking] offline resume stage: ",
                  " -> ",
                  "",
                ])),
              this.$1,
              t,
            ),
              (this.$1 = t));
          }),
          (n.processOfflinePreview = function (t) {
            if (
              (this.$12.onPreview(),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logOfflinePreviewT(),
              this.isResumeFromRestartComplete())
            )
              (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][blocking] Offline session is complete when receiving offline preview ib.",
                  ])),
              ),
                o("WAWebOfflineResumeUtils").exceedResumeWithOpenTabLimit(
                  t.message,
                  t.receipt,
                ) &&
                  (o("WALogger").LOG(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][blocking] restart client due to exceed the LIMIT, message: ",
                        ", receipt: ",
                        "",
                      ])),
                    t.message,
                    t.receipt,
                  ),
                  o("WAWebOfflineResumeUtils").refreshWindow(
                    "open_tab_limit_blocking",
                    { msg: t.message, receipt: t.receipt },
                  )),
                o("WAWebJSHaltDetector").jsHaltDetector.restartDetection(),
                this.$13(
                  o("WAWebOfflineResumeConst").ResumeStatus
                    .RESUME_WITH_OPEN_TAB,
                ),
                o("WAWebBackendApi").frontendFireAndForget(
                  "updateChatSortListener",
                  { enable: !1 },
                ),
                self.setTimeout(function () {
                  o("WAWebBackendApi").frontendFireAndForget(
                    "updateChatSortListener",
                    { enable: !0 },
                  );
                }, 7e3));
            else if (this.$1 === o("WAWebOfflineResumeConst").ResumeStatus.INIT)
              (o("WAWebAppTracker").AppTracker.start(
                o("WAWebAppTracker").AppTrackerType.BlockingOR,
              ),
                r("WAWebBrokerGlobalAppState").initOrUpdateTracking(
                  o("WAWebWamEnumWebcScenarioType").WEBC_SCENARIO_TYPE
                    .OFFLINE_RESUME,
                ),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.logOfflineCount(t),
                (this.$5 = t.message > 0),
                (this.$4 = t.message === 0),
                (this.offlineMessagePreviewCounter = t.message),
                (this.$2 = 0),
                (this.$9 = Date.now()),
                o("WAWebSignalProtocolStore").enableMemSignalStore(),
                o("WAWebBackendApi").frontendFireAndForget(
                  "triggerOfflineProgressUpdateFromBridge",
                  {},
                ),
                o("WAWebJSHaltDetector").jsHaltDetector.restartDetection(),
                this.$13(
                  o("WAWebOfflineResumeConst").ResumeStatus.RESUME_ON_RESTART,
                ),
                this.$14(t.message, t.receipt),
                this.$8.onOrAfter(
                  o("WAWebOfflineResumeConst").UI_UPDATE_TIME_MS,
                ),
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerOfflineProcessReady(),
                o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume][blocking] start handling offline stanza",
                    ])),
                ));
            else {
              var e = this.$9;
              if (e != null) {
                var n = Date.now() - e;
                n < o("WAWebOfflineResumeConst").OFFLINE_PREVIEW_PERIOD_MS
                  ? (o("WALogger").LOG(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][blocking] Accept multiple offline preview ibs during offline resume, delay ",
                          ".",
                        ])),
                      n,
                    ),
                    (this.offlineMessagePreviewCounter += t.message),
                    (this.$5 = this.offlineMessagePreviewCounter > 0),
                    (this.$4 = this.offlineMessagePreviewCounter === 0),
                    o(
                      "WAWebWamOfflineResumeReporter",
                    ).OfflineResumeReporter.logOfflineCount(t),
                    o("WAWebBackendApi").frontendFireAndForget(
                      "triggerOfflineProgressUpdateFromBridge",
                      {},
                    ))
                  : r("gkx")("9092")
                    ? o("WALogger")
                        .ERROR(
                          p ||
                            (p = babelHelpers.taggedTemplateLiteralLoose([
                              "[offline-resume][blocking] Reject multiple offline preview ibs during offline resume, delay ",
                              "",
                            ])),
                          n,
                        )
                        .sendLogs("offline-multiple-preview")
                    : o("WALogger").LOG(
                        _ ||
                          (_ = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume][blocking] Reject multiple offline preview ib during offline resume, delay ",
                            ".",
                          ])),
                        n,
                      );
              }
              this.$15();
            }
          }),
          (n.getOfflineDeliveryProgress = function () {
            return this.$4
              ? 100
              : this.offlineMessagePreviewCounter === -1
                ? 0
                : this.offlineMessagePreviewCounter === 0
                  ? 100
                  : Math.min(
                      Math.ceil(
                        (100 * this.$2) / this.offlineMessagePreviewCounter,
                      ),
                      100,
                    );
          }),
          (n.getProcessedOfflineMessageCount = function () {
            return Math.min(
              this.$2,
              Math.max(this.offlineMessagePreviewCounter, 0),
            );
          }),
          (n.processOfflineSessionComplete = async function (t) {
            if (!this.$12.isStaleCompletion()) return this.$16(t, !1);
          }),
          (n.$16 = async function (t, n) {
            var e,
              r = this,
              a = t;
            if (
              (self.setTimeout(function () {
                o("WAWebBackendApi").frontendFireAndForget(
                  "updateChatSortListener",
                  { enable: !0 },
                );
              }, 3e3),
              (e = this.$7) == null || e.cancel(),
              (this.$7 = null),
              o(
                "WAWebBackendEventBus",
              ).BackendEventBus.triggerOfflineProcessReady(),
              o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][blocking] start handling offline stanza",
                  ])),
              ),
              this.$1 === o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE)
            ) {
              (o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logLastStanzaT(),
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.commit());
              return;
            } else if (
              this.$1 ===
              o("WAWebOfflineResumeConst").ResumeStatus.RESUME_WITH_OPEN_TAB
            ) {
              (o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() ||
                (await o(
                  "WAWebMessageQueue",
                ).waitForLegacyOnlineMessageQueue()),
                await this.$17(),
                await o("WAWebApiPendingDeviceSync").doPendingDeviceSync(),
                this.$13(o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE),
                o("WAWebThreadMetadata").resetThreadMeta(),
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerOfflineDeliveryEnd(),
                o("WAWebBackendApi").frontendFireAndForget(
                  "updateChatSortListener",
                  { enable: !0 },
                ));
              return;
            }
            ((this.$5 = a > 0),
              (this.$4 = a === 0),
              (this.$6 = 0),
              self.setTimeout(function () {
                r.$6 >
                  o("WAWebOfflineResumeConst").OFFLINE_STANZA_COUNT_LIMIT &&
                  (o("WALogger").WARN(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][blocking] ",
                        " received after offline completion marker. Refreshing window due to potential server issue.",
                      ])),
                    r.$6,
                  ),
                  o("WAWebOfflineResumeUtils").refreshWindow(
                    "stanzas_after_complete_blocking",
                  ));
              }, o("WAWebOfflineResumeConst").OFFLINE_STANZA_COUNT_CHECK_TIMEOUT_MS),
              o("WAWebBackendApi").frontendFireAndForget(
                "triggerOfflineProgressUpdateFromBridge",
                {},
              ));
            var i = this.$12.beginSession(n);
            if (!i.deferIfAborted())
              return (
                this.$13(o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE),
                this.$18(i)
              );
          }),
          (n.isResumeFromRestartComplete = function () {
            return (
              this.$1 !==
                o("WAWebOfflineResumeConst").ResumeStatus.RESUME_ON_RESTART &&
              this.$1 !== o("WAWebOfflineResumeConst").ResumeStatus.INIT
            );
          }),
          (n.isResumeOnSocketDisconnectInProgress = function () {
            return (
              this.$1 ===
              o("WAWebOfflineResumeConst").ResumeStatus.RESUME_WITH_OPEN_TAB
            );
          }),
          (n.isResumeFromRestartInProgress = function () {
            return (
              this.$1 !== o("WAWebOfflineResumeConst").ResumeStatus.INIT &&
              !o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd
            );
          }),
          (n.isResumeComplete = function () {
            return (
              this.$1 === o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE
            );
          }),
          (n.getHasMessagesToDownload = function () {
            return this.$5;
          }),
          (n.getFinishedDownloading = function () {
            return this.getOfflineDeliveryProgress() === 100;
          }),
          (n.shouldUseOfflineResumeScreen = function () {
            return this.offlineMessagePreviewCounter > this.$2;
          }),
          (n.processDecryptResult = function (t) {
            (this.$15(),
              (this.$2 += 1),
              t === o("WAWebHandleMsgTypes").E2EProcessResult.RETRY &&
                (this.$3 += 1));
          }),
          (n.offlineStanzaReceivedAfterComplete = function () {
            this.isResumeFromRestartComplete() && (this.$6 += 1);
          }),
          (n.newOfflineStanza = function (t, n) {
            (this.$15(),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logAddOfflineSizeBytes(n),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logOldestStanzaTime(t));
          }),
          (n.getResumeUIProgressBarType = function () {
            return o("WAWebOfflineResumeTypes").ResumeUIProgressBarType.None;
          }),
          (n.$15 = function () {
            this.$7 &&
              this.$7.onOrAfter(
                o("WAWebOfflineResumeConst").OFFLINE_STANZA_TIMEOUT_MS,
              );
          }),
          (n.$14 = function (t, n) {
            var e,
              r = this;
            ((e = this.$7) == null || e.cancel(),
              (this.$7 = new (o("WAShiftTimer").ShiftTimer)(function () {
                r.$1 !== o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE &&
                  (o("WALogger").LOG(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][blocking]: offline session completed by timeout",
                      ])),
                  ),
                  o("WALogger")
                    .ERROR(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][blocking]offline resume finished by timeout",
                        ])),
                    )
                    .sendLogs("blocking-offline-resume-timeout", {
                      sampling: 0.01,
                    }),
                  o("WAWebOneQueue").handleOneQueueOfflineEnd(),
                  r.$16(t + n, !0).catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        C ||
                          (C = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume][blocking] processOfflineSessionComplete failed in timeout handler: ",
                            "",
                          ])),
                        e,
                      )
                      .sendLogs("blocking-offline-resume-timeout-handler", {
                        sampling: 0.01,
                      });
                  }),
                  (r.$7 = null),
                  o(
                    "WAWebWamOfflineResumeReporter",
                  ).OfflineResumeReporter.logMissedOfflineComplete());
              })),
              this.$7.onOrAfter(
                o("WAWebOfflineResumeConst").OFFLINE_STANZA_TIMEOUT_MS,
              ));
          }),
          (n.$18 = async function (t) {
            var e = t.watch();
            try {
              if (
                (this.$19(),
                o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
                  o("WAWebOfflineSyncQplSession").OfflineSyncPoint
                    .QueueDrainStart,
                ),
                await (o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()
                  ? o("WAWebOneQueue").waitForOneQueueOfflineWorkProcessed()
                  : o("WAWebMessageQueue").waitForLegacyOfflineMessageQueue()),
                t.deferIfAborted() ||
                  (o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
                    o("WAWebOfflineSyncQplSession").OfflineSyncPoint
                      .QueueDrainEnd,
                  ),
                  o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
                    (await o(
                      "WAWebOneQueue",
                    ).waitForOneQueueOfflineWorkDrained(),
                    t.deferIfAborted())))
              )
                return;
              ((this.$11 = !1),
                o("WAWebPageLoadLogging").endPageLoadQplMeasure(
                  "waitForOfflineMessageQueue",
                ),
                t.finish());
            } finally {
              e();
            }
            (await (o(
              "WAWebInboundMsgPersistedQueueAdapter",
            ).isInboundMsgPersistedQueueRegistered()
              ? this.$20()
              : this.$21()),
              o("WAWebThreadMetadata").resetThreadMeta(),
              o(
                "WAWebBackendEventBus",
              ).BackendEventBus.triggerOfflineDeliveryEnd(),
              o("WAWebAppTracker").AppTracker.stop(
                o("WAWebAppTracker").AppTrackerType.BlockingOR,
              ),
              o("WAWebUserPrefsGeneral")
                .setOfflinePushCount(0)
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      b ||
                        (b = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][blocking] setOfflinePushCount failed: ",
                          "",
                        ])),
                      e,
                    )
                    .sendLogs("blocking-offline-resume-push-count", {
                      sampling: 0.01,
                    });
                }),
              o("WAWebWamOfflineResumeReporter")
                .OfflineResumeReporter.commit()
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      v ||
                        (v = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][blocking] OfflineResumeReporter.commit failed: ",
                          "",
                        ])),
                      e,
                    )
                    .sendLogs("blocking-offline-resume-reporter-commit", {
                      sampling: 0.01,
                    });
                }),
              o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
                "processAllOrphanPaymentNotifications",
              ),
              o("WAWebChatThreadLogging")
                .uploadChatThreadLoggingEvents()
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      S ||
                        (S = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][blocking] uploadChatThreadLoggingEvents failed: ",
                          "",
                        ])),
                      e,
                    )
                    .sendLogs("blocking-offline-resume-upload-ctl", {
                      sampling: 0.01,
                    });
                }),
              r("WAWebBrokerGlobalAppState").initOrUpdateTracking(
                o("WAWebWamEnumWebcScenarioType").WEBC_SCENARIO_TYPE.IDLE,
              ),
              o("WAWebWamMemoryStat").setCurrentMemoryScenario(
                o("WAWebWamEnumWebcScenarioType").WEBC_SCENARIO_TYPE.IDLE,
              ),
              self.setTimeout(function () {
                o("WAWebApiPendingDeviceSync")
                  .doPendingDeviceSync()
                  .catch(function (e) {
                    o("WALogger")
                      .ERROR(
                        R ||
                          (R = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume][blocking] doPendingDeviceSync failed: ",
                            "",
                          ])),
                        e,
                      )
                      .sendLogs("blocking-offline-resume-device-sync", {
                        sampling: 0.01,
                      });
                  });
              }, o("WAWebOfflineResumeConst").OFFLINE_DEVICE_SYNC_DELAY),
              o("WALogger").LOG(
                L ||
                  (L = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][blocking] cancel progress bar timer",
                  ])),
              ),
              this.$8.forceRunNow(),
              this.$8.cancel());
          }),
          (n.$19 = function () {
            this.$11 ||
              ((this.$11 = !0),
              o("WAWebPageLoadLogging").startPageLoadQplMeasure(
                "waitForOfflineMessageQueue",
              ));
          }),
          (n.$20 = async function () {
            (o(
              "WAWebWamOfflineResumeReporter",
            ).OfflineResumeReporter.logLastStanzaT(),
              o(
                "WAWebInboundMsgPersistedQueueAdapter",
              ).promoteInboundMsgStartupChats(),
              await o(
                "WAWebInboundMsgPersistedQueueAdapter",
              ).pauseInboundMsgDrainUntilMainStreamReady(),
              this.$22(),
              await this.$23(!1),
              await this.$17(),
              await o("WAWebOfflineResumeUtils").clearOfflineSnapShot(),
              await o(
                "WAWebOfflineResumeUtils",
              ).updatePeerReceiptsAfterMainScreen(),
              this.$24());
          }),
          (n.$21 = async function () {
            (await this.$17(),
              this.$22(),
              o("WAWebPageLoadLogging").startPageLoadQplMeasure(
                "clearOfflineSnapShot",
              ),
              await o("WAWebOfflineResumeUtils").clearOfflineSnapShot(),
              o("WAWebPageLoadLogging").endPageLoadQplMeasure(
                "clearOfflineSnapShot",
              ),
              this.$24(),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logLastStanzaT(),
              await this.$23(!0));
          }),
          (n.$17 = async function () {
            var e = o("WAWebOfflineSyncQplSession").OfflineSyncQpl.getFlowId(),
              t = globalThis.performance.now();
            (await o(
              "WAWebInboundMsgPersistedQueueAdapter",
            ).waitForInboundMsgDrainIdle(),
              o(
                "WAWebOfflineSyncQplSession",
              ).OfflineSyncQpl.recordInboundDrainIdleWait(
                globalThis.performance.now() - t,
                e,
              ));
          }),
          (n.$22 = function () {
            ((this.$4 = !0),
              o("WAWebBackendApi").frontendFireAndForget(
                "triggerOfflineProgressUpdateFromBridge",
                {},
              ),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logOfflineDecryptionErrorCount(this.$3),
              o("WALogger").LOG(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][blocking] _onOfflineComplete: waitForOfflineMsgThread done, total decryption error: ",
                    "",
                  ])),
                this.$3,
              ),
              (this.$3 = 0));
          }),
          (n.$24 = function () {
            (o("WALogger").LOG(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume][blocking] _onOfflineComplete: clearOfflineSnapShot done.",
                ])),
            ),
              o("WAWebSignalProtocolStore").enablePersistSignalStore(),
              o("WAWebOfflineResumeUtils")
                .runReceiptCleanUpLoop()
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      I ||
                        (I = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][blocking] runReceiptCleanUpLoop failed: ",
                          "",
                        ])),
                      e,
                    )
                    .sendLogs("blocking-offline-resume-receipt-cleanup", {
                      sampling: 0.01,
                    });
                }));
          }),
          (n.$23 = async function (t) {
            (o("WAWebPageLoadLogging").startPageLoadQplMeasure(
              "loadMainScreen",
            ),
              await o("WAWebOfflineResumeUtils").loadMainScreen({
                shouldUpdateReceipts: t,
              }),
              o("WAWebPageLoadLogging").endPageLoadQplMeasure(
                "loadMainScreen",
              ));
          }),
          t
        );
      })();
    l.OfflineBlockingResumeStageManager = T;
  },
  98,
);
