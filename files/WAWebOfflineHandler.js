__d(
  "WAWebOfflineHandler",
  [
    "invariant",
    "WAComms",
    "WALogger",
    "WASmaxOfflineBatchRPC",
    "WAWebABProps",
    "WAWebAppTracker",
    "WAWebBackendEventBus",
    "WAWebBackgroundPauseGating",
    "WAWebBackgroundPauseState",
    "WAWebEventsWaitForReadyForOffline",
    "WAWebHandleMsgCommon",
    "WAWebHandleOfflineAbProps",
    "WAWebMessageQueueImpl",
    "WAWebNoop",
    "WAWebOfflineResumePrimarySnapshotGating",
    "WAWebOfflineResumeUtils",
    "WAWebOfflineSyncQplSession",
    "WAWebOneQueue",
    "WAWebPageLoadLogging",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebStorageCrashAnnotations",
    "WAWebWaitForInitialChatsSynced",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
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
      S = 200,
      R = 10,
      L = 200,
      E = 100,
      k = new Map([
        [0, 200],
        [1, 100],
        [2, 50],
        [3, 10],
      ]),
      I = R,
      T = 5e3,
      D = new Set(["message", "receipt", "status"]),
      x = 60 * 1e3,
      $ = B(),
      P = (function () {
        function t() {
          ((this.$2 = !1),
            (this.$3 = null),
            (this.$4 = 0),
            (this.$5 = !1),
            (this.$6 = !1),
            (this.$8 = S),
            (this.$9 = 0),
            (this.$10 = !1),
            (this.$11 = 0),
            (this.$12 = null),
            (this.$14 = null),
            (this.$15 = 0),
            (this.$16 = 0),
            (this.$17 = !1),
            (this.$18 = !1),
            (this.$19 = 0),
            (this.$20 = 0),
            (this.$21 = 0),
            (this.$24 = null),
            (this.$25 = 0),
            (this.$26 = 0));
        }
        var n = t.prototype;
        return (
          (n.initState = function (n) {
            (this.offlineResumeManager != null &&
              o("WALogger").ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume] initState called more than once",
                  ])),
              ),
              (this.offlineResumeManager = n.getBlockingStageManager()),
              o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
                blocking_resume: !0,
              }),
              (this.$1 = n.getNonblockingStageManager),
              (this.$22 = n.maybeRequestPrimarySnapshot),
              (this.$23 = n.rcodChunkFinder));
          }),
          (n.processOfflinePreviewIb = function (t) {
            (o("WAWebPageLoadLogging").addPageLoadQplPoint(
              "offline_preview_received",
            ),
              o("WAWebAppTracker").AppTracker.start(
                o("WAWebAppTracker").AppTrackerType.OfflineResume,
              ),
              o(
                "WAWebStorageCrashAnnotations",
              ).annotateCrashWithOfflineResumeMessages(t));
            var e = !this.isResumeFromRestartComplete();
            if (
              (this.$27(),
              (this.$10 = !o("WAWebRuntimeEnvironmentUtils").isServiceWorker()),
              this.$1 != null)
            ) {
              var n = this.$1;
              o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
              this.isResumeFromRestartComplete()
                ? q(t.message)
                  ? (o("WALogger").LOG(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "[resume-from-open-tab][non-blocking] resume from current state of app",
                        ])),
                    ),
                    (this.offlineResumeManager = n({ mainScreenLoaded: !0 })))
                  : (o("WALogger").LOG(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "[resume-from-open-tab] restart client due to exceed the LIMIT, message: ",
                          "",
                        ])),
                      t.message,
                    ),
                    o("WAWebOfflineResumeUtils").refreshWindow(
                      "open_tab_limit",
                      { msg: t.message },
                    ))
                : !this.$2 &&
                  !this.isResumeFromRestartComplete() &&
                  q(t.message) &&
                  (o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
                    blocking_resume: !1,
                  }),
                  (this.offlineResumeManager = n()));
            }
            ((this.$2 = !0),
              W(),
              o("WAWebOneQueue").handleOneQueueOfflineStart(t),
              this.offlineResumeManager.processOfflinePreview(t),
              this.$28(t),
              this.$29(e),
              this.$30(e));
          }),
          (n.processMessageDecryptResult = function (t) {
            (this.offlineResumeManager.processDecryptResult(t),
              (this.$4 -= 1),
              this.$31(),
              this.$32());
          }),
          (n.addOfflinePendingMessage = function () {
            this.isResumeFromRestartComplete() || (this.$4 += 1);
          }),
          (n.newOfflineStanza = function (t, n, r) {
            var e = this;
            return (
              (this.$20 = Math.max(this.$20 - 1, 0)),
              this.$33(),
              (this.$5 = !1),
              (this.$9 = Math.max(this.$9, r)),
              this.$7 == null &&
                (this.$7 = self.setTimeout(function () {
                  (e.$32(),
                    (e.$7 = null),
                    o("WALogger").LOG(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][adaptive] _endBatchCheck: done",
                        ])),
                    ));
                }, 0)),
              this.offlineResumeManager.newOfflineStanza(t, n, r)
            );
          }),
          (n.countOfflineEnvelope = function (t) {
            var e = this;
            return !t.attrs.offline ||
              !D.has(t.tag) ||
              M(t) ||
              !o(
                "WAWebOfflineResumePrimarySnapshotGating",
              ).isOfflineResumePrimarySnapshotEnabled()
              ? r("WAWebNoop")
              : ((this.$21 += 1),
                function () {
                  ((e.$21 -= 1), e.$34() && e.$32());
                });
          }),
          (n.offlineStanzaReceivedAfterComplete = function () {
            return this.offlineResumeManager.offlineStanzaReceivedAfterComplete();
          }),
          (n.getOfflineDeliveryProgress = function () {
            return this.offlineResumeManager.getOfflineDeliveryProgress();
          }),
          (n.getProcessedOfflineMessageCount = function () {
            return this.offlineResumeManager.getProcessedOfflineMessageCount();
          }),
          (n.getOfflineMessageCount = function () {
            return Math.max(
              this.offlineResumeManager.offlineMessagePreviewCounter,
              0,
            );
          }),
          (n.isResumeOnSocketDisconnectInProgress = function () {
            return this.offlineResumeManager.isResumeOnSocketDisconnectInProgress();
          }),
          (n.isResumeFromRestartComplete = function () {
            return this.offlineResumeManager.isResumeFromRestartComplete();
          }),
          (n.isResumeComplete = function () {
            return this.offlineResumeManager.isResumeComplete();
          }),
          (n.getHasMessagesToDownload = function () {
            return this.offlineResumeManager.getHasMessagesToDownload();
          }),
          (n.getFinishedDownloading = function () {
            return this.getOfflineDeliveryProgress() === 100;
          }),
          (n.processOfflineIb = function (t) {
            var e = this;
            return (
              (this.$3 = Date.now()),
              o("WAWebPageLoadLogging").addPageLoadQplPoint("offline_received"),
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
                o("WAWebOfflineSyncQplSession").OfflineSyncPoint
                  .OfflineIbReceived,
              ),
              (this.$17 = !1),
              this.$35(),
              o("WAWebOneQueue").handleOneQueueOfflineIb(),
              this.offlineResumeManager
                .processOfflineSessionComplete(t)
                .finally(function () {
                  (o("WAWebAppTracker").AppTracker.stop(
                    o("WAWebAppTracker").AppTrackerType.OfflineResume,
                  ),
                    e.$36());
                })
            );
          }),
          (n.queueOfflineMessage = function (t) {
            t !== o("WAWebHandleMsgCommon").MSG_CATEGORY.peer &&
              (this.$25 += 1);
          }),
          (n.startOfflineMessage = function (t) {
            t !== o("WAWebHandleMsgCommon").MSG_CATEGORY.peer &&
              (this.$25 = Math.max(this.$25 - 1, 0));
          }),
          (n.checkForRcodChunk = function (t) {
            if (this.$37()) {
              var e;
              (e = this.$23) == null || e.check(t, this.$25);
            }
          }),
          (n.shouldUseOfflineResumeScreen = function () {
            return this.offlineResumeManager.shouldUseOfflineResumeScreen();
          }),
          (n.getResumeUIProgressBarType = function () {
            return this.offlineResumeManager.getResumeUIProgressBarType();
          }),
          (n.hasReceivedOfflinePreviewIb = function () {
            return this.$2;
          }),
          (n.getMsSinceOfflineIb = function () {
            var e = this.$3;
            return e == null ? null : Date.now() - e;
          }),
          (n.hasInitOfflineResumeManager = function () {
            return this.offlineResumeManager != null;
          }),
          (n.getResumeType = function () {
            return this.offlineResumeManager.resumeType;
          }),
          (n.$27 = function () {
            ((this.$5 = !1), (this.$6 = !1), (this.$11 = 0));
            var e = this.$12;
            e != null &&
              ((this.$12 = null),
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markBatchAbandoned(
                e,
              ));
          }),
          (n.$38 = function () {
            var e = o(
              "WAWebOfflineSyncQplSession",
            ).OfflineSyncQpl.markBatchRequest();
            return ((this.$12 = e), e);
          }),
          (n.$39 = async function (t, n) {
            n === void 0 && (n = !1);
            var e = this.$38(),
              r = this.$15;
            this.$40(t, n);
            var a = await F(t);
            a === "sent"
              ? o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markBatchSent(e)
              : (this.$41(r, t, n), this.$42(e, a));
          }),
          (n.$40 = function (t, n) {
            o(
              "WAWebOfflineResumePrimarySnapshotGating",
            ).isOfflineResumePrimarySnapshotEnabled() &&
              ((this.$20 += t),
              n || ((this.$19 -= t), this.$17 && (this.$17 = this.$19 > 0)));
          }),
          (n.$41 = function (t, n, r) {
            t === this.$15 &&
              ((this.$20 = Math.max(this.$20 - n, 0)),
              r ? ((this.$17 = !1), (this.$18 = !0)) : (this.$19 += n));
          }),
          (n.$42 = function (t, n) {
            this.$12 === t &&
              ((this.$12 = null),
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markBatchAbandoned(
                t,
              ),
              n === "failed" && ((this.$5 = !1), (this.$11 = 0)));
          }),
          (n.$28 = function (t) {
            var e,
              n = (e = o("WAComms").getComms()) == null ? void 0 : e.socketId;
            (n !== this.$14 && this.$43(n),
              (this.$16 += t.message),
              (this.$19 += t.count));
          }),
          (n.$43 = function (t) {
            ((this.$14 = t),
              (this.$15 += 1),
              (this.$16 = 0),
              (this.$17 = !1),
              (this.$18 = !1),
              (this.$19 = 0),
              (this.$20 = 0),
              (this.$25 = 0),
              this.$36());
          }),
          (n.$29 = function (t) {
            this.$18 ||
              !this.$44(t) ||
              (o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][rcod] receiving the backlog ahead of processing: ",
                    "",
                  ])),
                this.$19,
              ),
              (this.$17 = this.$19 > 0),
              this.$45());
          }),
          (n.$44 = function (t) {
            return !q(this.$16) && this.$46(t);
          }),
          (n.$46 = function (t) {
            return (
              t &&
              !o(
                "WAWebWaitForInitialChatsSynced",
              ).isWaitForInitialChatsSyncedPending() &&
              !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
              !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
              o(
                "WAWebOfflineResumePrimarySnapshotGating",
              ).isOfflineResumePrimarySnapshotEnabled()
            );
          }),
          (n.$30 = function (t) {
            var e, n;
            if (!(this.$26 === this.$15 || q(this.$16) || !this.$46(t))) {
              ((this.$26 = this.$15),
                o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume][rcod] requesting recent conversations at ",
                      " offline messages",
                    ])),
                  this.$16,
                ));
              var r = this.$14;
              ((e = this.$23) == null ||
                e.start(function () {
                  return U(r);
                }),
                (n = this.$22) == null || n.call(this));
            }
          }),
          (n.$35 = function () {
            var e,
              t = this;
            ((e = this.$23) == null ? void 0 : e.isSearching()) === !0 &&
              this.$24 == null &&
              (this.$24 = self.setTimeout(function () {
                return t.$36();
              }, x));
          }),
          (n.$31 = function () {
            if (this.$37()) {
              var e;
              (e = this.$23) == null || e.onMessageProcessed(this.$25);
            }
          }),
          (n.$37 = function () {
            var e;
            return ((e = this.$23) == null ? void 0 : e.isSearching()) !== !0
              ? !1
              : this.isResumeComplete() && this.$24 == null
                ? (this.$36(), !1)
                : !0;
          }),
          (n.$36 = function () {
            var e;
            (this.$24 != null &&
              (self.clearTimeout(this.$24), (this.$24 = null)),
              (e = this.$23) == null || e.stop());
          }),
          (n.$34 = function () {
            return this.$17 && !this.isResumeComplete();
          }),
          (n.$47 = function () {
            return this.$34() && !w();
          }),
          (n.$32 = function () {
            this.$47() ? this.$45() : this.$48() && this.$49();
          }),
          (n.$48 = function () {
            return !this.$34() || this.$50() >= N(L);
          }),
          (n.$50 = function () {
            return T - this.$20 - this.$21;
          }),
          (n.$45 = function () {
            var e = this.$19,
              t = Math.min(this.$50(), e);
            t > 0 && t >= Math.min(L, e) && this.$51(t);
          }),
          (n.$51 = function (t) {
            var e = N(t);
            ((this.$19 -= e), (this.$17 = this.$19 > 0), this.$52(e, !0, !0));
          }),
          (n.$33 = function () {
            var e = this.$12;
            e != null &&
              ((this.$12 = null),
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markBatchArrived(
                e,
              ));
          }),
          (n.$53 = async function () {
            var e = o(
              "WAWebOfflineSyncQplSession",
            ).OfflineSyncQpl.markReadyWaitStart();
            (await o(
              "WAWebEventsWaitForReadyForOffline",
            ).waitForOfflineProcessReady(),
              e &&
                o(
                  "WAWebOfflineSyncQplSession",
                ).OfflineSyncQpl.markReadyWaitEnd());
          }),
          (n.$52 = function (t, n, r) {
            var e = this;
            (n === void 0 && (n = !1), r === void 0 && (r = !1));
            var a = n === !0 || this.$11 === 0;
            (this.$13 != null && self.clearTimeout(this.$13),
              a
                ? (o("WALogger").LOG(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][adaptive][debounced] _maybeRequestMoreStanza: request next batch, pending message ",
                        "",
                      ])),
                    this.$4,
                  ),
                  this.$39(t, r),
                  (this.$11 = Date.now()),
                  (this.$9 = 0),
                  (this.$5 = !0),
                  (this.$6 = !1))
                : (this.$13 = self.setTimeout(function () {
                    e.$54();
                  }, E)));
          }),
          (n.$54 = async function (t) {
            t === void 0 && (t = !1);
            var e = Date.now() - this.$11,
              n =
                t ||
                (!this.isResumeComplete() &&
                  this.$4 <= S &&
                  e >= E &&
                  this.$5 === !1 &&
                  this.$6 === !0);
            if (
              !(
                (this.isResumeComplete() || this.$5 || this.$6) &&
                (this.isResumeComplete() ||
                  o("WALogger").LOG(
                    f ||
                      (f = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][adaptive][debounced] _maybeRequestMoreStanzaDebounced: skipDebouncing: ",
                        ", prevPending: ",
                        ", currentPending: ",
                        ", complete: ",
                        "",
                      ])),
                    n,
                    this.$5,
                    this.$6,
                    this.isResumeComplete(),
                  ),
                n === !1)
              ) &&
              this.$4 <= S
            ) {
              (o("WALogger").LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][adaptive][debounced] _maybeRequestMoreStanzaDebounced: start request next batch",
                  ])),
              ),
                (this.$6 = !0),
                await this.$53());
              var r = S;
              ((r = $(this.$9, this.$8)), (this.$8 = r), this.$55(r, n));
            }
          }),
          (n.$55 = function (t, n) {
            var e = N(t);
            if (!this.$34() || this.$56(e)) {
              this.$52(e, n);
              return;
            }
            ((this.$6 = !1), this.$32());
          }),
          (n.$56 = function (t) {
            return w() && this.$50() >= t;
          }),
          (n.$49 = async function (t) {
            if (
              (t === void 0 && (t = !1),
              !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled())
            ) {
              if (this.$10) return this.$54(t);
              if (this.isResumeComplete() || this.$5 || this.$6) {
                this.isResumeComplete() ||
                  o("WALogger").LOG(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][adaptive] _maybeRequestMoreStanza: skip, prevPending: ",
                        ", currentPending: ",
                        ", complete: ",
                        "",
                      ])),
                    this.$5,
                    this.$6,
                    this.isResumeComplete(),
                  );
                return;
              }
              this.$4 <= S &&
                (o("WALogger").LOG(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume][adaptive] _maybeRequestMoreStanza: start request next batch",
                    ])),
                ),
                (this.$6 = !0),
                await this.$53(),
                this.$39(S),
                (this.$6 = !1),
                (this.$5 = !0),
                o("WALogger").LOG(
                  C ||
                    (C = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume][adaptive] _maybeRequestMoreStanza: request next batch, pending message ",
                      "",
                    ])),
                  this.$4,
                ));
            }
          }),
          t
        );
      })();
    function N(e) {
      return w() ? Math.min(e, I) : e;
    }
    function M(e) {
      var t = e.attrs.type;
      return e.tag === "receipt" && (t === "retry" || t === "enc_rekey_retry");
    }
    function w() {
      return o("WAWebBackgroundPauseState").backgroundPauseState.get() && A();
    }
    function A() {
      return (
        !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
        o("WAWebBackgroundPauseGating").isVoipDeprioritizeOfflineResumeEnabled()
      );
    }
    async function F(e) {
      var t;
      if (
        ((t = o("WAComms").getComms()) == null
          ? void 0
          : t.isSocketConnected()) !== !0
      )
        return (
          o("WALogger").LOG(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "[offline-resume] offline batch not sent: no connected socket",
              ])),
          ),
          "not_connected"
        );
      try {
        return (
          await o("WASmaxOfflineBatchRPC").sendBatchRPC({
            offlineBatchCount: e,
          }),
          "sent"
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume] offline batch request failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("offline-batch-request-failed"),
          "failed"
        );
      }
    }
    function O(e) {
      var t = e.currentSize,
        n = e.multiplier,
        r = n === void 0 ? 0.2 : n,
        o = e.prevRetryCount,
        a = e.retryCount;
      if (a === 0) return L;
      if (a > 3) return R;
      var i = null,
        l = a - (o != null ? o : 0);
      if (l === 0) {
        var u;
        ((i = Math.floor(t * r) + t),
          ((u = k.get(a - 1)) != null ? u : L) <= i && (i = t));
      } else i = k.get(a);
      return (
        i != null || s(0, 75725, a, o != null ? o : "N/A", t),
        i != null ? i : L
      );
    }
    function B() {
      var e = null;
      return function (t, n) {
        var r = o("WAWebHandleOfflineAbProps").getOfflineDynamicBatchConfig(),
          a = r.multiplier,
          i = r.version,
          l = e;
        return (
          (e = t),
          i === "progressive"
            ? O({
                currentSize: n,
                multiplier: a,
                prevRetryCount: l,
                retryCount: t,
              })
            : L
        );
      };
    }
    function W() {
      var e = o("WAWebMessageQueueImpl").getMessageQueueImpl();
      (o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
        message_queue_impl: e,
      }),
        o("WAWebOfflineSyncQplSession").OfflineSyncQpl.addAnnotations({
          string: { message_queue_impl: e },
        }));
    }
    function q(e) {
      return !(
        e >=
        o("WAWebABProps").getABPropConfigValue(
          "web_non_blocking_offline_resume_max_message_count",
        )
      );
    }
    function U(e) {
      var t = o("WAComms").getComms();
      return (
        (t == null ? void 0 : t.socketId) === e &&
        (t == null ? void 0 : t.isSocketConnected()) === !0
      );
    }
    var V = new P();
    ((l.DEFAULT_MAX_BATCH_SIZE = L),
      (l.OfflineMessageHandlerImpl = P),
      (l.capBatchSizeForActiveCall = N),
      (l.OfflineMessageHandler = V));
  },
  98,
);
