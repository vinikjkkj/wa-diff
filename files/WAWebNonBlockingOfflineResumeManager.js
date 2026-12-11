__d(
  "WAWebNonBlockingOfflineResumeManager",
  [
    "WALogger",
    "WAShiftTimer",
    "WAWebApiPendingDeviceSync",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBrokerGlobalAppState",
    "WAWebChatThreadLogging",
    "WAWebHandleMsgTypes",
    "WAWebInboundMsgPersistedQueueAdapter",
    "WAWebJSHaltDetector",
    "WAWebMessageQueue",
    "WAWebMessageQueueImpl",
    "WAWebOffdStorageUpdateOfflinePeerReceipts",
    "WAWebOfflineResumeConst",
    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
    "WAWebOfflineResumeTypes",
    "WAWebOfflineResumeUtils",
    "WAWebOfflineSyncQplSession",
    "WAWebOneQueue",
    "WAWebOneQueueConnectionAbortGuard",
    "WAWebSignalProtocolStore",
    "WAWebThreadMetadata",
    "WAWebUserPrefsGeneral",
    "WAWebWamEnumWebcScenarioType",
    "WAWebWamMemoryStat",
    "WAWebWamOfflineResumeReporter",
    "WAWebWorkerSafeBackendApi",
    "cr:37442",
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
      S = (e = n("cr:37442")) != null ? e : {},
      R = S.reconcileMetaAiUnreadCounts,
      L = 100,
      E = (function () {
        function e(e) {
          var t = this;
          ((this.$9 = null),
            (this.$11 = new (o("WAShiftTimer").ShiftTimer)(function () {
              (o("WAWebBackendApi").frontendFireAndForget(
                "triggerOfflineProgressUpdateFromBridge",
                {},
              ),
                t.$11.onOrAfter(
                  o("WAWebOfflineResumeConst").UI_UPDATE_TIME_MS,
                ));
            })),
            (this.$12 = 95),
            (this.$13 = !1),
            (this.$14 = new (o(
              "WAWebOneQueueConnectionAbortGuard",
            ).OneQueueConnectionAbortGuard)(
              function () {
                ((t.$1 === o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE ||
                  t.$1 ===
                    o("WAWebOfflineResumeConst").ResumeStatus
                      .RESUME_ON_RESTART) &&
                  t.$15(o("WAWebOfflineResumeConst").ResumeStatus.INIT),
                  t.$9 == null &&
                    t.$16(Math.max(t.offlineMessagePreviewCounter, 0), 0));
              },
              function () {
                return (
                  t.$1 ===
                    o("WAWebOfflineResumeConst").ResumeStatus
                      .RESUME_WITH_OPEN_TAB ||
                  t.$1 === o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE
                );
              },
              function () {
                t.$11.cancel();
              },
            )),
            (this.resumeType = o(
              "WAWebOfflineResumeTypes",
            ).ResumeType.NonBlocking),
            e != null && e.mainScreenLoaded && (this.$6 = !0),
            this.$17());
        }
        var t = e.prototype;
        return (
          (t.updateOptions = function (t) {
            var e;
            this.$6 =
              (e = t == null ? void 0 : t.mainScreenLoaded) != null ? e : !1;
          }),
          (t.$17 = function () {
            ((this.offlineMessagePreviewCounter = -1),
              (this.$2 = 0),
              (this.$3 = 0),
              (this.$4 = !1),
              (this.$5 = null),
              (this.$1 = o("WAWebOfflineResumeConst").ResumeStatus.INIT));
          }),
          (t.$15 = function (t) {
            (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume][non-blocking] offline resume stage: ",
                  " -> ",
                  "",
                ])),
              this.$1,
              t,
            ),
              (this.$1 = t));
          }),
          (t.processOfflinePreview = function (t) {
            if (
              (this.$14.onPreview(),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logOfflinePreviewT(),
              this.$6 &&
                (o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[resume-from-open-tab] reset offline delivery end to false",
                    ])),
                ),
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerOfflineDeliveryStateReset()),
              this.isResumeFromRestartComplete())
            )
              (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][non-blocking] Offline session is complete when receiving offline preview ib.",
                  ])),
              ),
                o("WAWebOfflineResumeUtils").exceedResumeWithOpenTabLimit(
                  t.message,
                  t.receipt,
                ) &&
                  (o("WALogger").LOG(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][non-blocking] restart client due to exceed the LIMIT, message: ",
                        ", receipt: ",
                        "",
                      ])),
                    t.message,
                    t.receipt,
                  ),
                  o("WAWebOfflineResumeUtils").refreshWindow(
                    "open_tab_limit_nonblocking",
                    { msg: t.message, receipt: t.receipt },
                  )),
                o("WAWebJSHaltDetector").jsHaltDetector.restartDetection(),
                this.$15(
                  o("WAWebOfflineResumeConst").ResumeStatus
                    .RESUME_WITH_OPEN_TAB,
                ),
                this.$16(t.message, t.receipt),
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
              this.$18(t);
            else {
              var e = this.$10;
              if (e != null) {
                var n = Date.now() - e;
                n < o("WAWebOfflineResumeConst").OFFLINE_PREVIEW_PERIOD_MS
                  ? (o("WALogger").LOG(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][non-blocking] Accept multiple offline preview ibs during offline resume, delay ",
                          ".",
                        ])),
                      n,
                    ),
                    (this.offlineMessagePreviewCounter += t.message),
                    (this.$5 = !1),
                    (this.$4 = !0),
                    o(
                      "WAWebWamOfflineResumeReporter",
                    ).OfflineResumeReporter.logOfflineCount(t))
                  : r("gkx")("9092")
                    ? o("WALogger")
                        .ERROR(
                          p ||
                            (p = babelHelpers.taggedTemplateLiteralLoose([
                              "[offline-resume][non-blocking] Reject multiple offline preview ibs during offline resume, delay ",
                              "",
                            ])),
                          n,
                        )
                        .sendLogs("offline-multiple-preview")
                    : o("WALogger").LOG(
                        _ ||
                          (_ = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume][non-blocking] Reject multiple offline preview ib during offline resume, delay ",
                            ".",
                          ])),
                        n,
                      );
              }
              this.$19();
            }
          }),
          (t.getOfflineDeliveryProgress = function () {
            return this.offlineMessagePreviewCounter === 0
              ? this.$12
              : Math.min(
                  Math.ceil(
                    (100 * this.$2) / this.offlineMessagePreviewCounter,
                  ),
                  this.$12,
                );
          }),
          (t.getProcessedOfflineMessageCount = function () {
            return Math.min(
              this.$2,
              Math.max(this.offlineMessagePreviewCounter, 0),
            );
          }),
          (t.$18 = function (t) {
            (r("WAWebBrokerGlobalAppState").initOrUpdateTracking(
              o("WAWebWamEnumWebcScenarioType").WEBC_SCENARIO_TYPE
                .OFFLINE_RESUME,
            ),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logOfflineCount(t),
              this.$13 ||
                ((this.$13 = !0),
                o(
                  "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
                ).msgProcessReporter.activate(t)),
              (this.offlineMessagePreviewCounter = t.message),
              (this.$5 = !1),
              (this.$4 = !0),
              (this.$2 = 0),
              (this.$10 = Date.now()),
              o("WAWebSignalProtocolStore").enableMemSignalStore(),
              o("WAWebBackendApi").frontendFireAndForget(
                "triggerOfflineProgressUpdateFromBridge",
                {},
              ),
              o("WAWebJSHaltDetector").jsHaltDetector.restartDetection(),
              this.$11.onOrAfter(
                o("WAWebOfflineResumeConst").UI_UPDATE_TIME_MS,
              ),
              this.$15(
                o("WAWebOfflineResumeConst").ResumeStatus.RESUME_ON_RESTART,
              ),
              this.$16(t.message, t.receipt),
              !this.$6 && !this.$7
                ? (this.$7 = o("WAWebOfflineResumeUtils").loadMainScreen({}))
                : o("WALogger").LOG(
                    f ||
                      (f = babelHelpers.taggedTemplateLiteralLoose([
                        "[resume-from-open-tab] Main screen is loaded",
                      ])),
                  ));
          }),
          (t.processOfflineSessionComplete = async function (t) {
            if (!this.$14.isStaleCompletion()) return this.$20(!1);
          }),
          (t.$20 = async function (t) {
            var e = this;
            if (
              (self.setTimeout(function () {
                o("WAWebBackendApi").frontendFireAndForget(
                  "updateChatSortListener",
                  { enable: !0 },
                );
              }, 3e3),
              this.$21(),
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
                await this.$22(),
                await o("WAWebApiPendingDeviceSync").doPendingDeviceSync(),
                this.$15(o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE),
                o("WAWebThreadMetadata").resetThreadMeta(),
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerOfflineDeliveryEnd(),
                o("WAWebBackendApi").frontendFireAndForget(
                  "updateChatSortListener",
                  { enable: !0 },
                ));
              return;
            } else
              this.$1 === o("WAWebOfflineResumeConst").ResumeStatus.INIT &&
                ((this.$5 = !1),
                (this.$4 = !0),
                o("WAWebBackendApi").frontendFireAndForget(
                  "triggerOfflineProgressUpdateFromBridge",
                  {},
                ),
                !this.$6 &&
                  !this.$7 &&
                  (this.$7 = o("WAWebOfflineResumeUtils").loadMainScreen({})));
            var n = this.$14.beginSession(t);
            if (!n.deferIfAborted()) {
              var r = n.watch();
              try {
                await this.$7;
              } finally {
                r();
              }
              if (!this.$23(n))
                return (
                  (this.$8 = 0),
                  self.setTimeout(function () {
                    e.$8 >
                      o("WAWebOfflineResumeConst").OFFLINE_STANZA_COUNT_LIMIT &&
                      (o("WALogger").WARN(
                        g ||
                          (g = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume][non-blocking] ",
                            " received after offline completion marker. Refreshing window due to potential server issue.",
                          ])),
                        e.$8,
                      ),
                      o("WAWebOfflineResumeUtils").refreshWindow(
                        "stanzas_after_complete_nonblocking",
                      ));
                  }, o("WAWebOfflineResumeConst").OFFLINE_STANZA_COUNT_CHECK_TIMEOUT_MS),
                  this.$15(o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE),
                  this.$24(n)
                );
            }
          }),
          (t.$21 = function () {
            var e;
            ((e = this.$9) == null || e.cancel(), (this.$9 = null));
          }),
          (t.$23 = function (t) {
            var e = t.isActive();
            return t.deferIfAborted()
              ? (e &&
                  this.$9 == null &&
                  this.$1 !==
                    o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE &&
                  this.$16(Math.max(this.offlineMessagePreviewCounter, 0), 0),
                !0)
              : !1;
          }),
          (t.isResumeFromRestartComplete = function () {
            return (
              this.$1 !==
                o("WAWebOfflineResumeConst").ResumeStatus.RESUME_ON_RESTART &&
              this.$1 !== o("WAWebOfflineResumeConst").ResumeStatus.INIT
            );
          }),
          (t.isResumeFromRestartInProgress = function () {
            return (
              this.$1 !== o("WAWebOfflineResumeConst").ResumeStatus.INIT &&
              !o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd
            );
          }),
          (t.isResumeOnSocketDisconnectInProgress = function () {
            return (
              this.$1 ===
              o("WAWebOfflineResumeConst").ResumeStatus.RESUME_WITH_OPEN_TAB
            );
          }),
          (t.isResumeComplete = function () {
            return (
              this.$1 === o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE
            );
          }),
          (t.getHasMessagesToDownload = function () {
            return this.$5;
          }),
          (t.getFinishedDownloading = function () {
            return this.getOfflineDeliveryProgress() === 100;
          }),
          (t.shouldUseOfflineResumeScreen = function () {
            return this.offlineMessagePreviewCounter > this.$2;
          }),
          (t.processDecryptResult = function (t) {
            (this.$19(),
              (this.$2 += 1),
              t === o("WAWebHandleMsgTypes").E2EProcessResult.RETRY &&
                (this.$3 += 1));
          }),
          (t.offlineStanzaReceivedAfterComplete = function () {
            this.isResumeFromRestartComplete() && (this.$8 += 1);
          }),
          (t.newOfflineStanza = function (t, n) {
            (o(
              "WAWebWamOfflineResumeReporter",
            ).OfflineResumeReporter.logAddOfflineSizeBytes(n),
              o(
                "WAWebWamOfflineResumeReporter",
              ).OfflineResumeReporter.logOldestStanzaTime(t),
              this.$19());
          }),
          (t.getResumeUIProgressBarType = function () {
            return !o("WAWebBackendEventBus").BackendEventBus
              .isOfflineDeliveryEnd && this.offlineMessagePreviewCounter >= L
              ? o("WAWebOfflineResumeTypes").ResumeUIProgressBarType.Toastbar
              : o("WAWebOfflineResumeTypes").ResumeUIProgressBarType.None;
          }),
          (t.$19 = function () {
            this.$9 &&
              this.$9.onOrAfter(
                o("WAWebOfflineResumeConst").OFFLINE_STANZA_TIMEOUT_MS,
              );
          }),
          (t.$16 = function (t, n) {
            var e,
              r = this;
            ((e = this.$9) == null || e.cancel(),
              (this.$9 = new (o("WAShiftTimer").ShiftTimer)(function () {
                r.$1 !== o("WAWebOfflineResumeConst").ResumeStatus.COMPLETE &&
                  (o("WALogger").LOG(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][non-blocking]: offline session completed by timeout",
                      ])),
                  ),
                  o("WALogger")
                    .ERROR(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][non-blocking] offline resume finished by timeout",
                        ])),
                    )
                    .sendLogs("non-blocking-offline-resume-timeout", {
                      sampling: 0.01,
                    }),
                  o("WAWebOneQueue").handleOneQueueOfflineEnd(),
                  r.$20(!0),
                  (r.$9 = null),
                  o(
                    "WAWebWamOfflineResumeReporter",
                  ).OfflineResumeReporter.logMissedOfflineComplete());
              })),
              this.$9.onOrAfter(
                o("WAWebOfflineResumeConst").OFFLINE_STANZA_TIMEOUT_MS,
              ));
          }),
          (t.$24 = async function (t) {
            var e = t.watch();
            try {
              if (
                (o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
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
                  o(
                    "WAWebWamOfflineResumeReporter",
                  ).OfflineResumeReporter.logOfflineDecryptionErrorCount(
                    this.$3,
                  ),
                  o(
                    "WAWebWamOfflineResumeReporter",
                  ).OfflineResumeReporter.logLastStanzaT(),
                  o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
                    (await o(
                      "WAWebOneQueue",
                    ).waitForOneQueueOfflineWorkDrained(),
                    t.deferIfAborted())))
              )
                return;
              t.finish();
            } finally {
              e();
            }
            (await this.$22(),
              o("WAWebThreadMetadata").resetThreadMeta(),
              o("WALogger").LOG(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][non-blocking] _onOfflineComplete: waitForOfflineMsgThread done, total decryption error: ",
                    "",
                  ])),
                this.$3,
              ),
              (this.$3 = 0),
              await o("WAWebOfflineResumeUtils").clearOfflineSnapShot(),
              (this.$12 = 97),
              await this.$7,
              await o(
                "WAWebOffdStorageUpdateOfflinePeerReceipts",
              ).updatePeerReceipts());
            try {
              await (R == null ? void 0 : R());
            } catch (e) {
              o("WALogger").LOG(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][non-blocking] reconcileMetaAiUnreadCounts failed: ",
                    "",
                  ])),
                String(e),
              );
            }
            ((this.$12 = 99),
              o("WALogger").LOG(
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][non-blocking] _onOfflineComplete: clearOfflineSnapShot done.",
                  ])),
              ),
              o(
                "WAWebBackendEventBus",
              ).BackendEventBus.triggerOfflineDeliveryEnd(),
              (this.$13 = !1),
              o("WAWebUserPrefsGeneral").setOfflinePushCount(0),
              this.$11.forceRunNow(),
              this.$11.cancel(),
              o("WAWebWamOfflineResumeReporter").OfflineResumeReporter.commit(),
              o("WAWebSignalProtocolStore").enablePersistSignalStore(),
              o("WAWebOfflineResumeUtils").runReceiptCleanUpLoop(),
              o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
                "processAllOrphanPaymentNotifications",
              ),
              o("WAWebChatThreadLogging").uploadChatThreadLoggingEvents(),
              r("WAWebBrokerGlobalAppState").initOrUpdateTracking(
                o("WAWebWamEnumWebcScenarioType").WEBC_SCENARIO_TYPE.IDLE,
              ),
              o("WAWebWamMemoryStat").setCurrentMemoryScenario(
                o("WAWebWamEnumWebcScenarioType").WEBC_SCENARIO_TYPE.IDLE,
              ),
              self.setTimeout(function () {
                o("WAWebApiPendingDeviceSync").doPendingDeviceSync();
              }, o("WAWebOfflineResumeConst").OFFLINE_DEVICE_SYNC_DELAY));
          }),
          (t.$22 = async function () {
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
          e
        );
      })();
    l.OfflineNonBlockingResumeStageManager = E;
  },
  98,
);
