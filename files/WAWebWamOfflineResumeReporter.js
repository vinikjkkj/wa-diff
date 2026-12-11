__d(
  "WAWebWamOfflineResumeReporter",
  [
    "$InternalEnum",
    "WALogger",
    "WARandomHex",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebAppTracker",
    "WAWebDBTableUsage",
    "WAWebGetAllModelStorageTableNames",
    "WAWebNullFunc",
    "WAWebOfflineResumeStageWamEvent",
    "WAWebOfflineResumeWamEvent",
    "WAWebOfflineSyncQplSession",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsMultiDevice",
    "WAWebWamEnumOfflineResumeModes",
    "WAWebWamEnumOfflineResumeStages",
    "WAWebWamEnumWebScenarioCode",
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
      g = 0.01,
      h,
      y = n("$InternalEnum").Mirrored([
        "ResumeFromRestart",
        "ResumeFromOpentab",
      ]),
      C = (function () {
        function t(e, t) {
          ((this._sessionId = t),
            (this._offlineStartT = self.performance.now()),
            (this._resumeMode = e),
            globalThis.document != null &&
              (this._isStartedInForeground = !globalThis.document.hidden));
        }
        var n = t.prototype;
        return (
          (n._commitOfflineStage = function (n, a) {
            var t = {
              offlineSessionId: this._sessionId,
              offlineResumeMode:
                this._resumeMode === y.ResumeFromOpentab
                  ? o("WAWebWamEnumOfflineResumeModes").OFFLINE_RESUME_MODES
                      .RESUME_FROM_OPEN_TAB
                  : o("WAWebWamEnumOfflineResumeModes").OFFLINE_RESUME_MODES
                      .RESUME_FROM_RESTART,
              offlineStageTimestampMs: Math.floor(
                self.performance.now() - this._offlineStartT,
              ),
              currentOfflineStage: n,
            };
            if (
              (globalThis.document != null &&
                (t.isResumeInForeground = !globalThis.document.hidden),
              this._isStartedInForeground != null &&
                (t.isResumeStartedInForeground = this._isStartedInForeground),
              a != null && (t.handshakeT = a),
              n ===
                o("WAWebWamEnumOfflineResumeStages").OFFLINE_RESUME_STAGES
                  .PROCESS_COMPLETE)
            )
              try {
                h == null || h(t);
              } catch (t) {
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[offline-resume] process_complete fields provider failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t));
              }
            var i = new (o(
              "WAWebOfflineResumeStageWamEvent",
            ).OfflineResumeStageWamEvent)(t);
            (this._addOfflineMetadata(i), i.commit());
          }),
          (n.logOfflineStart = function () {
            this._offlineStartT = self.performance.now();
          }),
          (n.logSocketConnect = function (t) {
            this._commitOfflineStage(
              o("WAWebWamEnumOfflineResumeStages").OFFLINE_RESUME_STAGES
                .SOCKET_CONNECT,
              t,
            );
          }),
          (n.logProcessComplete = function () {
            this._commitOfflineStage(
              o("WAWebWamEnumOfflineResumeStages").OFFLINE_RESUME_STAGES
                .PROCESS_COMPLETE,
            );
          }),
          (n.logScreenLoad = function () {
            this._commitOfflineStage(
              o("WAWebWamEnumOfflineResumeStages").OFFLINE_RESUME_STAGES
                .SCREEN_LOAD,
            );
          }),
          (n.logOfflinePreview = function () {
            this._commitOfflineStage(
              o("WAWebWamEnumOfflineResumeStages").OFFLINE_RESUME_STAGES
                .OFFLINE_PREVIEW,
            );
          }),
          (n.logOfflineCount = function (t) {
            var e, n, r, o;
            (((e = this._offlineMessageCount) != null ? e : 0) === 0 &&
              (this._offlineMessageCount = t.message),
              ((n = this._offlineReceiptCount) != null ? n : 0) === 0 &&
                (this._offlineReceiptCount = t.receipt),
              ((r = this._offlineNotificationCount) != null ? r : 0) === 0 &&
                (this._offlineNotificationCount = t.notification),
              ((o = this._offlineCallCount) != null ? o : 0) === 0 &&
                (this._offlineCallCount = t.call));
          }),
          (n.logOfflineDecryptionErrorCount = function (t) {
            this._offlineDecryptErrorCount = t;
          }),
          (n.logOfflineChatThreadCount = function (t) {
            this._chatThreadCount = t;
          }),
          (n.logOldestStanzaTime = function (t) {
            (this._oldestStanzaTs == null || this._oldestStanzaTs > t) &&
              (this._oldestStanzaTs = t);
          }),
          (n.setLastPushCompleteTimestamp = function () {
            this._lastPushCompleteTimestampMs = o(
              "WAWebUserPrefsGeneral",
            ).getLastPushCompleteTimestamp();
          }),
          (n._addOfflineMetadata = function (t) {
            (this._offlineMessageCount != null &&
              (t.offlineMessageCount = this._offlineMessageCount),
              this._offlineReceiptCount != null &&
                (t.offlineReceiptCount = this._offlineReceiptCount),
              this._offlineNotificationCount != null &&
                (t.offlineNotificationCount = this._offlineNotificationCount),
              this._offlineCallCount != null &&
                (t.offlineCallCount = this._offlineCallCount),
              this._oldestStanzaTs != null &&
                (t.mailboxAge = R(this._oldestStanzaTs)),
              this._offlineDecryptErrorCount != null &&
                (t.offlineDecryptErrorCount = this._offlineDecryptErrorCount),
              this._chatThreadCount != null &&
                (t.chatThreadCount = S(this._chatThreadCount, 10)),
              this._lastPushCompleteTimestampMs != null &&
                t.currentOfflineStage ===
                  o("WAWebWamEnumOfflineResumeStages").OFFLINE_RESUME_STAGES
                    .SOCKET_CONNECT &&
                ((t.lastPushTimestampMs = this._lastPushCompleteTimestampMs),
                o("WAWebUserPrefsGeneral").clearLastPushCompleteTimestamp(),
                (this._lastPushCompleteTimestampMs = null)));
          }),
          t
        );
      })(),
      b = (function (e) {
        function t() {
          for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (t = e.call.apply(e, [this].concat(r)) || this),
            (t.offlinePreviewCount = 0),
            babelHelpers.assertThisInitialized(t) ||
              babelHelpers.assertThisInitialized(t)
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAWebOfflineResumeWamEvent").OfflineResumeWamEvent),
      v = (function () {
        function e() {
          ((this.$1 = null),
            (this.$2 = null),
            (this.qpl = o("WAWebOfflineSyncQplSession").OfflineSyncQpl),
            (this.getPageLoadId = o("WAWebNullFunc").returnNull),
            (this.$3 = y.ResumeFromRestart),
            (this.$4 = o(
              "WAWebOfflineSyncQplSession",
            ).OfflineSyncEntryPoint.WhatsApp),
            (this.$5 = null),
            this._initEvents(y.ResumeFromRestart));
        }
        var t = e.prototype;
        return (
          (t._initEvents = function (t) {
            ((this.isInitialSync = !1),
              (this.oldestStanzaTs = 0),
              (this.offlineResume = new b()),
              (this.offlineResume.offlineMessageCount = 0),
              (this.offlineResume.offlineReceiptCount = 0),
              (this.offlineResume.offlineNotificationCount = 0),
              (this.offlineResume.offlineCallCount = 0),
              (this.offlineResume.offlineDecryptErrorCount = 0),
              (this.offlineResume.offlineSizeBytes = 0),
              (this.offlineResume.chatThreadCount = 0),
              (this.offlineResume.preackMessageCount = 0),
              (this.offlineResume.preackReceiptCount = 0),
              (this.offlineResume.isOfflineCompleteMissed = !1),
              this.$1 != null &&
                ((this.offlineResume.preacksCount = this.$1), (this.$1 = null)),
              (this.$3 = t));
            var e = this._generateOfflineSessionId();
            ((this.offlineSessionId = e),
              (this.offlineStage = new C(t, e)),
              (this.endTableUsageMetric = o(
                "WAWebDBTableUsage",
              ).beginDBTableUsage({
                webScenario: o("WAWebWamEnumWebScenarioCode").WEB_SCENARIO_CODE
                  .OFFLINE_RESUME,
                tablesToLog: new Set(
                  o("WAWebGetAllModelStorageTableNames")
                    .allModelStorageTableNames,
                ),
                offlineSessionId: e,
              })));
          }),
          (t.logOldestStanzaTime = function (t) {
            (this.offlineStage.logOldestStanzaTime(t),
              this.offlineResume != null &&
                (this.oldestStanzaTs === 0 || this.oldestStanzaTs > t) &&
                (this.oldestStanzaTs = t));
          }),
          (t.logOfflineCount = function (t) {
            var e, n, r, a;
            (this.offlineStage.logOfflineCount(t),
              this.offlineStage.logOfflinePreview(),
              this.offlineResume &&
                ((this.offlineResume.offlinePreviewCount = t.count),
                ((e = this.offlineResume.offlineMessageCount) != null
                  ? e
                  : 0) === 0 &&
                  (this.offlineResume.offlineMessageCount = t.message),
                ((n = this.offlineResume.offlineReceiptCount) != null
                  ? n
                  : 0) === 0 &&
                  (this.offlineResume.offlineReceiptCount = t.receipt),
                ((r = this.offlineResume.offlineNotificationCount) != null
                  ? r
                  : 0) === 0 &&
                  (this.offlineResume.offlineNotificationCount =
                    t.notification),
                ((a = this.offlineResume.offlineCallCount) != null ? a : 0) ===
                  0 && (this.offlineResume.offlineCallCount = t.call),
                o("WAWebOfflineSyncQplSession").OfflineSyncQpl.addAnnotations({
                  int: { offlinePreviewCount: t.count },
                })));
          }),
          (t.logOfflineDecryptionErrorCount = function (t) {
            (this.offlineStage.logOfflineDecryptionErrorCount(t),
              this.offlineResume &&
                (this.offlineResume.offlineDecryptErrorCount = t));
          }),
          (t.logAddOfflineSizeBytes = function (t) {
            this.offlineResume && (this.offlineResume.offlineSizeBytes += t);
          }),
          (t.logOfflineChatThreadCount = function (t) {
            this.offlineStage.logOfflineChatThreadCount(t);
            var e = S(t, 10);
            this.offlineResume && (this.offlineResume.chatThreadCount = e);
          }),
          (t.logOfflinePreackCount = function (t, n) {
            (n === void 0 && (n = !1),
              this.offlineResume &&
                (n === !0
                  ? (this.offlineResume.preackMessageCount += t)
                  : (this.offlineResume.preackReceiptCount += t)));
          }),
          (t.logPendingPreackCount = function (t) {
            if (this.offlineResume) {
              this.offlineResume.preacksCount = t;
              return;
            }
            this.$1 = t;
          }),
          (t.getPendingPreackCount = function () {
            var e, t;
            return (e =
              (t = this.offlineResume) == null ? void 0 : t.preacksCount) !=
              null
              ? e
              : this.$1;
          }),
          (t.logOfflinePassiveT = function () {
            var e;
            ((e = this.offlineResume) == null ? void 0 : e.passiveModeT) ==
              null && this._logPerformanceT("passiveModeT");
          }),
          (t._logPerformanceT = function (t) {
            var e = Math.floor(self.performance.now());
            this.offlineResume != null && (this.offlineResume[t] = e);
          }),
          (t.logLastStanzaT = function () {
            var e;
            ((e = this.offlineResume) == null ? void 0 : e.lastStanzaT) ==
              null &&
              (this._logPerformanceT("lastStanzaT"),
              this.isInitialSync ||
                (this.offlineStage.logProcessComplete(),
                o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
                  o("WAWebOfflineSyncQplSession").OfflineSyncPoint
                    .ProcessComplete,
                )));
          }),
          (t.logMainScreenLoadT = function () {
            (this._logPerformanceT("mainScreenLoadT"),
              this.isInitialSync || this.offlineStage.logScreenLoad());
          }),
          (t.logOfflinePreviewT = function () {
            (this._logPerformanceT("offlinePreviewT"),
              this.isInitialSync ||
                o("WAWebOfflineSyncQplSession").OfflineSyncQpl.mark(
                  o("WAWebOfflineSyncQplSession").OfflineSyncPoint
                    .OfflinePreviewReceived,
                ));
          }),
          (t.logOfflineStartT = function () {
            (this._logPerformanceT("pageLoadT"),
              this.offlineStage.logOfflineStart(),
              globalThis.document != null &&
                this.offlineResume &&
                (this.offlineResume.isResumeStartedInForeground =
                  !globalThis.document.hidden));
          }),
          (t.logHandshakeT = function (t) {
            this.$2 = t;
          }),
          (t.logSocketConnectT = function () {
            this._logPerformanceT("socketConnectT");
            var e = this.$2;
            ((this.$2 = null),
              e != null &&
                this.offlineResume != null &&
                (this.offlineResume.handshakeT = e),
              this.isInitialSync ||
                (this.$6(e), this.offlineStage.logSocketConnect(e)));
          }),
          (t.$6 = function (t) {
            var e = this;
            if (!this.isInitialSync) {
              var n;
              o("WAWebOfflineSyncQplSession").OfflineSyncQpl.begin({
                entryPoint: this.$4,
                getIsBlockingResume: function () {
                  return e.offlineResume != null
                    ? e.isBlockingOfflineResume(e.offlineResume)
                    : null;
                },
                guestExperienceType: this.$5,
                mode:
                  this.$3 === y.ResumeFromOpentab
                    ? o("WAWebOfflineSyncQplSession").OfflineSyncMode
                        .FromOpenTab
                    : o("WAWebOfflineSyncQplSession").OfflineSyncMode
                        .FromRestart,
                sessionId: this.offlineSessionId,
              });
              var r =
                (n = this.offlineResume) == null
                  ? void 0
                  : n.isResumeStartedInForeground;
              r != null &&
                o("WAWebOfflineSyncQplSession").OfflineSyncQpl.addAnnotations({
                  bool: { isResumeStartedInForeground: r },
                });
              var a = this.getPageLoadId();
              (a != null &&
                o("WAWebOfflineSyncQplSession").OfflineSyncQpl.addAnnotations({
                  string: { page_load_id: a },
                }),
                t != null &&
                  o("WAWebOfflineSyncQplSession").OfflineSyncQpl.addAnnotations(
                    { int: { handshake_t: t } },
                  ));
            }
          }),
          (t.setEntryPoint = function (t, n) {
            ((this.$4 = t), (this.$5 = n));
          }),
          (t.setPageLoadIdProvider = function (t) {
            this.getPageLoadId = t;
          }),
          (t.setProcessCompleteFieldsProvider = function (t) {
            h = t;
          }),
          (t.logMissedOfflineComplete = function () {
            this.offlineResume &&
              (this.offlineResume.isOfflineCompleteMissed = !0);
          }),
          (t.setIsInitialSync = function () {
            this.isInitialSync = !0;
          }),
          (t.setLastPushCompleteTimestamp = function () {
            return this.offlineStage.setLastPushCompleteTimestamp();
          }),
          (t.isBlockingOfflineResume = function (t) {
            return t.lastStanzaT != null && t.mainScreenLoadT != null
              ? t.lastStanzaT < t.mainScreenLoadT
              : t.socketConnectT != null &&
                  t.lastStanzaT != null &&
                  t.mainScreenLoadT == null
                ? !0
                : t.socketConnectT != null &&
                    t.lastStanzaT == null &&
                    t.mainScreenLoadT != null
                  ? !1
                  : null;
          }),
          (t.commit = async function () {
            var e = this.offlineResume;
            if (e) {
              ((e.offlineSizeBytes = S(e.offlineSizeBytes, 1e3)),
                (e.mailboxAge = R(this.oldestStanzaTs)),
                await o("WAWebUserPrefsMultiDevice").setRecentMailboxAgeDays(
                  e.mailboxAge,
                ));
              var t = this.isBlockingOfflineResume(e);
              (e.lastStanzaT != null &&
                e.socketConnectT != null &&
                ((e.offlineProcessingT = e.lastStanzaT - e.socketConnectT),
                o("WAWebAppTracker").attachWAMAppContext(
                  e,
                  e.offlineProcessingT,
                )),
                globalThis.document != null &&
                  (e.isResumeInForeground = !globalThis.document.hidden),
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume] done cnt=",
                      " msg=",
                      " rcpt=",
                      " notif=",
                      " call=",
                      " chat=",
                      "",
                    ])),
                  e.offlinePreviewCount,
                  e.offlineMessageCount,
                  e.offlineReceiptCount,
                  e.offlineNotificationCount,
                  e.offlineCallCount,
                  e.chatThreadCount,
                ),
                o("WALogger").LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume] sz=",
                      " decErr=",
                      " preMsg=",
                      " preRcpt=",
                      " lastT=",
                      " pageT=",
                      "",
                    ])),
                  e.offlineSizeBytes,
                  e.offlineDecryptErrorCount,
                  e.preackMessageCount,
                  e.preackReceiptCount,
                  e.lastStanzaT,
                  e.pageLoadT,
                ),
                o("WALogger").LOG(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume] sockT=",
                      " hsT=",
                      " passT=",
                      " prevT=",
                      " mainT=",
                      " procT=",
                      " fg=",
                      "",
                    ])),
                  e.socketConnectT,
                  e.handshakeT,
                  e.passiveModeT,
                  e.offlinePreviewT,
                  e.mainScreenLoadT,
                  e.offlineProcessingT,
                  e.isResumeInForeground,
                ),
                o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[offline-resume] done startFg=",
                      " blocking=",
                      " age=",
                      "",
                    ])),
                  e.isResumeStartedInForeground,
                  t,
                  e.mailboxAge,
                ));
              var n = e.offlinePreviewCount === 0;
              if (
                (this.isInitialSync ||
                  o("WAWebOfflineSyncQplSession").OfflineSyncQpl.endSuccess({
                    int: { decryptErrorCount: e.offlineDecryptErrorCount },
                  }),
                !this.isInitialSync && !n)
              ) {
                (e.commit(), this.endTableUsageMetric());
                var r = 120 * 1e3,
                  a = 10,
                  i = Math.max(e.mainScreenLoadT, e.lastStanzaT);
                (i - e.socketConnectT > r &&
                  o("WALogger")
                    .ERROR(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume] load time > limit: ",
                          "",
                        ])),
                      e.mainScreenLoadT,
                    )
                    .sendLogs("slow-offline-resume", { sampling: g }),
                  e.offlineDecryptErrorCount > a &&
                    o("WALogger")
                      .ERROR(
                        p ||
                          (p = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume] decrypt err > limit: ",
                            "",
                          ])),
                        e.offlineDecryptErrorCount,
                      )
                      .sendLogs("slow-offline-resume", { sampling: g }));
              } else
                (o("WAWebABProps").getABPropConfigValue("web_memlab_fixes_4") &&
                  o("WAWebDBTableUsage").discardDBTableUsage(
                    this.endTableUsageMetric,
                  ),
                  this.isInitialSync
                    ? o("WALogger").LOG(
                        _ ||
                          (_ = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume] skip: initial sync",
                          ])),
                      )
                    : n &&
                      o("WALogger").LOG(
                        f ||
                          (f = babelHelpers.taggedTemplateLiteralLoose([
                            "[offline-resume] skip: no envelopes",
                          ])),
                      ));
              this.offlineResume = null;
            }
          }),
          (t.resetEvent = function () {
            this.offlineResume == null &&
              (this._initEvents(y.ResumeFromOpentab), this.logOfflineStartT());
          }),
          (t._generateOfflineSessionId = function () {
            return (
              "" +
              o("WARandomHex").randomHex(4) +
              o("WATimeUtils").unixTimeWithoutClockSkewCorrection().toString(10)
            );
          }),
          e
        );
      })();
    function S(e, t) {
      return r("gkx")("26258") ? Math.round(e / t) * t : e;
    }
    function R(e) {
      if (e === 0) return 0;
      var t = o("WATimeUtils").unixTime() - e;
      return Math.round(t / o("WATimeUtils").DAY_SECONDS);
    }
    var L = new v();
    ((l.roundUp = S), (l.countDays = R), (l.OfflineResumeReporter = L));
  },
  98,
);
