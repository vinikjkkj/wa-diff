__d(
  "WAWebOfflineHandler",
  [
    "invariant",
    "WAComms",
    "WALogger",
    "WAWebABProps",
    "WAWebAppTracker",
    "WAWebBackendEventBus",
    "WAWebBackgroundPauseGating",
    "WAWebBackgroundPauseState",
    "WAWebCommsWorkerReady",
    "WAWebEventsWaitForReadyForOffline",
    "WAWebHandleMsgCommon",
    "WAWebHandleOfflineAbProps",
    "WAWebMessageQueueImpl",
    "WAWebNoop",
    "WAWebOfflineBatchRequest",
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
      v = 200,
      S = 10,
      R = 200,
      L = 100,
      E = new Map([
        [0, 200],
        [1, 100],
        [2, 50],
        [3, 10],
      ]),
      k = S,
      I = 5e3,
      T = new Set(["message", "receipt", "status"]),
      D = 60 * 1e3,
      x = O(),
      $ = (function () {
        function t() {
          ((this.$2 = !1),
            (this.$3 = null),
            (this.$4 = 0),
            (this.$5 = !1),
            (this.$6 = !1),
            (this.$8 = v),
            (this.$9 = 0),
            (this.$10 = !1),
            (this.$11 = 0),
            (this.$12 = null),
            (this.$14 = null),
            (this.$15 = null),
            (this.$16 = null),
            (this.$17 = 0),
            (this.$18 = 0),
            (this.$19 = 0),
            (this.$20 = !1),
            (this.$21 = !1),
            (this.$22 = 0),
            (this.$23 = 0),
            (this.$24 = 0),
            (this.$27 = null),
            (this.$28 = 0),
            (this.$29 = 0),
            (this.$30 = "receiving"));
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
              (this.$25 = n.maybeRequestPrimarySnapshot),
              (this.$26 = n.rcodChunkFinder));
          }),
          (n.processOfflinePreviewIb = function (t, n) {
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
              (this.$31(),
              (this.$10 = !o("WAWebRuntimeEnvironmentUtils").isServiceWorker()),
              this.$1 != null)
            ) {
              var r = this.$1;
              o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
              this.isResumeFromRestartComplete()
                ? W(t.message)
                  ? (o("WALogger").LOG(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "[resume-from-open-tab][non-blocking] resume from current state of app",
                        ])),
                    ),
                    (this.offlineResumeManager = r({ mainScreenLoaded: !0 })))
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
                  W(t.message) &&
                  (o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
                    blocking_resume: !1,
                  }),
                  (this.offlineResumeManager = r()));
            }
            ((this.$2 = !0),
              B(),
              o("WAWebOneQueue").handleOneQueueOfflineStart(t),
              this.offlineResumeManager.processOfflinePreview(t),
              this.$32(t, e, n));
          }),
          (n.processMessageDecryptResult = function (t) {
            (this.offlineResumeManager.processDecryptResult(t),
              (this.$4 -= 1),
              this.$33());
          }),
          (n.addOfflinePendingMessage = function () {
            this.isResumeFromRestartComplete() || (this.$4 += 1);
          }),
          (n.newOfflineStanza = function (t, n, r) {
            var e = this;
            return (
              (this.$23 = Math.max(this.$23 - 1, 0)),
              this.$34(),
              (this.$5 = !1),
              (this.$9 = Math.max(this.$9, r)),
              this.$7 == null &&
                (this.$7 = self.setTimeout(function () {
                  (e.$33(),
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
              !T.has(t.tag) ||
              N(t) ||
              !o(
                "WAWebOfflineResumePrimarySnapshotGating",
              ).isOfflineResumePrimarySnapshotEnabled()
              ? r("WAWebNoop")
              : ((this.$24 += 1),
                function () {
                  ((e.$24 -= 1), e.$35() && e.$33());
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
            ((this.$3 = Date.now()),
              o("WAWebPageLoadLogging").addPageLoadQplPoint("offline_received"),
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
                o("WAWebOfflineSyncQplSession").OfflineSyncPoint
                  .OfflineIbReceived,
              ),
              (this.$20 = !1),
              this.$36(),
              o("WAWebOneQueue").handleOneQueueOfflineIb());
            var n = this.$17;
            return this.offlineResumeManager
              .processOfflineSessionComplete(t)
              .finally(function () {
                (o("WAWebAppTracker").AppTracker.stop(
                  o("WAWebAppTracker").AppTrackerType.OfflineResume,
                ),
                  e.$37(n));
              });
          }),
          (n.queueOfflineMessage = function (t) {
            t !== o("WAWebHandleMsgCommon").MSG_CATEGORY.peer &&
              (this.$28 += 1);
          }),
          (n.startOfflineMessage = function (t) {
            t !== o("WAWebHandleMsgCommon").MSG_CATEGORY.peer &&
              (this.$28 = Math.max(this.$28 - 1, 0));
          }),
          (n.checkForRcodChunk = function (t) {
            if (this.$38()) {
              var e;
              (e = this.$26) == null || e.check(t, this.$28);
            }
          }),
          (n.getChosenRcodChunk = function () {
            var e;
            return (e = this.$26) == null ? void 0 : e.getChosenChunk(this.$28);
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
          (n.$31 = function () {
            ((this.$5 = !1), (this.$6 = !1), (this.$11 = 0));
            var e = this.$12;
            e != null &&
              ((this.$12 = null),
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markBatchAbandoned(
                e,
              ));
          }),
          (n.$39 = function () {
            var e = o(
              "WAWebOfflineSyncQplSession",
            ).OfflineSyncQpl.markBatchRequest();
            return ((this.$12 = e), e);
          }),
          (n.$40 = async function (t, n) {
            n === void 0 && (n = !1);
            var e = this.$39(),
              r = this.$17;
            this.$41(t, n);
            var a = await A(t);
            r === this.$17 &&
              (a === "sent"
                ? o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markBatchSent(
                    e,
                  )
                : (this.$42(t, n), this.$43(e, a)));
          }),
          (n.$41 = function (t, n) {
            o(
              "WAWebOfflineResumePrimarySnapshotGating",
            ).isOfflineResumePrimarySnapshotEnabled() &&
              ((this.$23 += t),
              n || ((this.$22 -= t), this.$20 && (this.$20 = this.$22 > 0)));
          }),
          (n.$42 = function (t, n) {
            ((this.$23 = Math.max(this.$23 - t, 0)),
              n ? ((this.$20 = !1), (this.$21 = !0)) : (this.$22 += t));
          }),
          (n.$43 = function (t, n) {
            this.$12 === t &&
              ((this.$12 = null),
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markBatchAbandoned(
                t,
              ),
              n === "failed" && ((this.$5 = !1), (this.$11 = 0)));
          }),
          (n.$32 = function (t, n, r) {
            var e = o("WAComms").getComms();
            (r != null &&
              (e == null ||
                r.socketId === o("WAComms").DEFAULT_SOCKET_ID ||
                r.socketId !== e.socketId ||
                !q(r.origin, e))) ||
              (this.$44(e, r),
              (this.$18 += t.message),
              (this.$22 += t.count),
              this.$45(n),
              r != null && ((this.$19 += t.message), this.$46(n, r)));
          }),
          (n.$44 = function (t, n) {
            var e = t == null ? void 0 : t.socketId;
            (t !== this.$14 ||
              e !== this.$15 ||
              (n != null && n.origin !== this.$16)) &&
              (this.$47(e),
              (this.$14 = t),
              (this.$16 = n == null ? void 0 : n.origin));
          }),
          (n.$47 = function (t) {
            ((this.$15 = t),
              (this.$17 += 1),
              (this.$18 = 0),
              (this.$19 = 0),
              (this.$20 = !1),
              (this.$21 = !1),
              (this.$22 = 0),
              (this.$23 = 0),
              (this.$28 = 0),
              this.$48(),
              (this.$30 = "receiving"));
          }),
          (n.$45 = function (t) {
            this.$21 ||
              !this.$49(t) ||
              (o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][rcod] receiving the backlog ahead of processing: ",
                    "",
                  ])),
                this.$22,
              ),
              (this.$20 = this.$22 > 0),
              this.$50());
          }),
          (n.$49 = function (t) {
            return !W(this.$18) && this.$51(t);
          }),
          (n.$51 = function (t) {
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
          (n.$46 = function (t, n) {
            this.$29 === this.$17 ||
              W(this.$19) ||
              !this.$51(t) ||
              ((this.$29 = this.$17), this.$52(this.$17, t, n));
          }),
          (n.$52 = function (t, n, r) {
            var e = this,
              a,
              i = r.origin,
              l = r.socketId,
              s = {
                socketId: l,
                workerGeneration:
                  typeof i == "number"
                    ? i
                    : o("WAWebCommsWorkerReady").getCommsWorkerGeneration(),
              },
              u = function () {
                return e.$53(t, r);
              };
            (a = this.$25) == null ||
              a.call(
                this,
                function (r) {
                  var o;
                  return !u() || !e.$51(n)
                    ? null
                    : ((o = e.$26) == null || o.start(r, u),
                      function () {
                        return e.$37(t);
                      });
                },
                s,
              );
          }),
          (n.$37 = function (t) {
            t === this.$17 && this.$48();
          }),
          (n.$53 = function (t, n) {
            var e = n.origin,
              r = n.socketId,
              a = o("WAComms").getComms();
            return (
              t === this.$17 &&
              a === this.$14 &&
              (a == null ? void 0 : a.socketId) === r &&
              (a == null ? void 0 : a.isSocketConnected()) === !0 &&
              q(e, a) &&
              this.$30 !== "closed" &&
              (!this.isResumeComplete() || this.$30 === "draining")
            );
          }),
          (n.$36 = function () {
            var e = this;
            this.$29 !== 0 &&
              this.$29 === this.$17 &&
              this.$30 === "receiving" &&
              ((this.$30 = "draining"),
              (this.$27 = self.setTimeout(function () {
                return e.$54();
              }, D)));
          }),
          (n.$54 = function () {
            ((this.$27 = null),
              this.getChosenRcodChunk() == null && this.$48());
          }),
          (n.$38 = function () {
            var e;
            return ((e = this.$26) == null ? void 0 : e.isSearching()) !== !0
              ? !1
              : this.isResumeComplete() && this.$30 !== "draining"
                ? (this.$48(), !1)
                : !0;
          }),
          (n.$48 = function () {
            var e;
            ((this.$30 = "closed"),
              this.$27 != null &&
                (self.clearTimeout(this.$27), (this.$27 = null)),
              (e = this.$26) == null || e.stop());
          }),
          (n.$35 = function () {
            return this.$20 && !this.isResumeComplete();
          }),
          (n.$55 = function () {
            return this.$35() && !M();
          }),
          (n.$33 = function () {
            this.$55() ? this.$50() : this.$56() && this.$57();
          }),
          (n.$56 = function () {
            return !this.$35() || this.$58() >= P(R);
          }),
          (n.$58 = function () {
            return I - this.$23 - this.$24;
          }),
          (n.$50 = function () {
            var e = this.$22,
              t = Math.min(this.$58(), e);
            t > 0 && t >= Math.min(R, e) && this.$59(t);
          }),
          (n.$59 = function (t) {
            var e = P(t);
            ((this.$22 -= e), (this.$20 = this.$22 > 0), this.$60(e, !0, !0));
          }),
          (n.$34 = function () {
            var e = this.$12;
            e != null &&
              ((this.$12 = null),
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.markBatchArrived(
                e,
              ));
          }),
          (n.$61 = async function () {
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
          (n.$60 = function (t, n, r) {
            var e = this;
            (n === void 0 && (n = !1), r === void 0 && (r = !1));
            var a = n === !0 || this.$11 === 0;
            (this.$13 != null && self.clearTimeout(this.$13),
              a
                ? (o("WALogger").LOG(
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume][adaptive][debounced] _maybeRequestMoreStanza: request next batch, pending message ",
                        "",
                      ])),
                    this.$4,
                  ),
                  this.$40(t, r),
                  (this.$11 = Date.now()),
                  (this.$9 = 0),
                  (this.$5 = !0),
                  (this.$6 = !1))
                : (this.$13 = self.setTimeout(function () {
                    e.$62();
                  }, L)));
          }),
          (n.$62 = async function (t) {
            t === void 0 && (t = !1);
            var e = Date.now() - this.$11,
              n =
                t ||
                (!this.isResumeComplete() &&
                  this.$4 <= v &&
                  e >= L &&
                  this.$5 === !1 &&
                  this.$6 === !0);
            if (
              !(
                (this.isResumeComplete() || this.$5 || this.$6) &&
                (this.isResumeComplete() ||
                  o("WALogger").LOG(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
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
              this.$4 <= v
            ) {
              (o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[offline-resume][adaptive][debounced] _maybeRequestMoreStanzaDebounced: start request next batch",
                  ])),
              ),
                (this.$6 = !0),
                await this.$61());
              var r = v;
              ((r = x(this.$9, this.$8)), (this.$8 = r), this.$63(r, n));
            }
          }),
          (n.$63 = function (t, n) {
            var e = P(t);
            if (!this.$35() || this.$64(e)) {
              this.$60(e, n);
              return;
            }
            ((this.$6 = !1), this.$33());
          }),
          (n.$64 = function (t) {
            return M() && this.$58() >= t;
          }),
          (n.$57 = async function (t) {
            if (
              (t === void 0 && (t = !1),
              !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled())
            ) {
              if (this.$10) return this.$62(t);
              if (this.isResumeComplete() || this.$5 || this.$6) {
                this.isResumeComplete() ||
                  o("WALogger").LOG(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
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
              this.$4 <= v &&
                (o("WALogger").LOG(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume][adaptive] _maybeRequestMoreStanza: start request next batch",
                    ])),
                ),
                (this.$6 = !0),
                await this.$61(),
                this.$40(v),
                (this.$6 = !1),
                (this.$5 = !0),
                o("WALogger").LOG(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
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
    function P(e) {
      return M() ? Math.min(e, k) : e;
    }
    function N(e) {
      var t = e.attrs.type;
      return e.tag === "receipt" && (t === "retry" || t === "enc_rekey_retry");
    }
    function M() {
      return o("WAWebBackgroundPauseState").backgroundPauseState.get() && w();
    }
    function w() {
      return (
        !o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
        o("WAWebBackgroundPauseGating").isVoipDeprioritizeOfflineResumeEnabled()
      );
    }
    async function A(e) {
      try {
        return (await o("WAWebOfflineBatchRequest").sendBatchRequestIfConnected(
          { offlineBatchCount: e },
        ))
          ? "sent"
          : (o("WALogger").LOG(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume] offline batch not sent: no connected socket",
                ])),
            ),
            "not_connected");
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[offline-resume] offline batch request failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("offline-batch-request-failed"),
          "failed"
        );
      }
    }
    function F(e) {
      var t = e.currentSize,
        n = e.multiplier,
        r = n === void 0 ? 0.2 : n,
        o = e.prevRetryCount,
        a = e.retryCount;
      if (a === 0) return R;
      if (a > 3) return S;
      var i = null,
        l = a - (o != null ? o : 0);
      if (l === 0) {
        var u;
        ((i = Math.floor(t * r) + t),
          ((u = E.get(a - 1)) != null ? u : R) <= i && (i = t));
      } else i = E.get(a);
      return (
        i != null || s(0, 75725, a, o != null ? o : "N/A", t),
        i != null ? i : R
      );
    }
    function O() {
      var e = null;
      return function (t, n) {
        var r = o("WAWebHandleOfflineAbProps").getOfflineDynamicBatchConfig(),
          a = r.multiplier,
          i = r.version,
          l = e;
        return (
          (e = t),
          i === "progressive"
            ? F({
                currentSize: n,
                multiplier: a,
                prevRetryCount: l,
                retryCount: t,
              })
            : R
        );
      };
    }
    function B() {
      var e = o("WAWebMessageQueueImpl").getMessageQueueImpl();
      (o("WAWebPageLoadLogging").addPageLoadQplAnnotation({
        message_queue_impl: e,
      }),
        o("WAWebOfflineSyncQplSession").OfflineSyncQpl.addAnnotations({
          string: { message_queue_impl: e },
        }));
    }
    function W(e) {
      return !(
        e >=
        o("WAWebABProps").getABPropConfigValue(
          "web_non_blocking_offline_resume_max_message_count",
        )
      );
    }
    function q(e, t) {
      return (
        e ===
        (typeof e == "number"
          ? o("WAWebCommsWorkerReady").getCommsWorkerGeneration()
          : t)
      );
    }
    var U = new $();
    ((l.DEFAULT_MAX_BATCH_SIZE = R),
      (l.OfflineMessageHandlerImpl = $),
      (l.capBatchSizeForActiveCall = P),
      (l.OfflineMessageHandler = U));
  },
  98,
);
