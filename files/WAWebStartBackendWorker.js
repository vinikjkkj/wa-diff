__d(
  "WAWebStartBackendWorker",
  [
    "QPLFlow",
    "WACrossPortalStateBridge",
    "WACrossWorkerPortal",
    "WAErrors",
    "WALogger",
    "WATimeUtils",
    "WATransferableResult",
    "WAWap",
    "WAWebABPropsCache",
    "WAWebABPropsJestE2EReadLog",
    "WAWebApiHydrateWidsUtil",
    "WAWebAppTracker",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBackendWorkerBackgroundPauseSync",
    "WAWebBackendWorkerBridge",
    "WAWebBackendWorkerClient",
    "WAWebBackendWorkerInitErrorWatcher",
    "WAWebBackendWorkerInitLivenessProbe",
    "WAWebBackendWorkerInitState",
    "WAWebBackendWorkerV2Resource",
    "WAWebClientPayloadForLoginWorkerCompatible",
    "WAWebCommsHandleStanza",
    "WAWebCommsWorkerProxy",
    "WAWebCommsWorkerReady",
    "WAWebCrashlog",
    "WAWebFBLoggerWorker",
    "WAWebGetMessageCache",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebIdentityChangeApiWorkerCompatible",
    "WAWebMainThreadQplHandler",
    "WAWebMainThreadUploadManagerHandler",
    "WAWebMediaHosts",
    "WAWebMediaHostsRawStateManager",
    "WAWebMessageInsertDebugPlaceholderWorkerCompatible",
    "WAWebMsgKey",
    "WAWebNetworkStatusStateManager",
    "WAWebNoiseInfoMainThread",
    "WAWebNoop",
    "WAWebODS",
    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
    "WAWebPageLoadLogging",
    "WAWebPersistedJobManagerWorkerCompatible",
    "WAWebRegisterPassiveTasksForConnect",
    "WAWebSuspiciousLinkWam",
    "WAWebSyncdOrphanWorkerCompatible",
    "WAWebUA",
    "WAWebUpdateMmSignalSharingExpirationWindowWorkerCompatible",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsMultiDevice",
    "WAWebUserPrefsScreenLockMainThread",
    "WAWebUserPrefsTabMutex",
    "WAWebWamOfflineResumeReporter",
    "WAWebWorkerSafeBackendApi",
    "WAXMultiSiteWebWorkerV4HasteResponseControllerRouteBuilder",
    "WAXMultiSiteWebWorkerV4InitScriptControllerRouteBuilder",
    "WebWorkerV4Resource",
    "getErrorSafe",
    "getSafeQplErrorMessage",
    "gkx",
    "justknobx",
    "qpl",
    "supportsModuleWorker",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _, f, g;
    function h(e) {
      throw new TypeError('"' + e + '" is read-only');
    }
    var y = "WAWebBackendWorker-" + o("WAWebUserPrefsTabMutex").THIS_TAB,
      C = "worker-killswitch-stolen",
      b = r("qpl")._(891427260, "2714"),
      v = new Map(),
      S = {
        initScriptRouteBuilder: r(
          "WAXMultiSiteWebWorkerV4InitScriptControllerRouteBuilder",
        ),
        hasteResponseRouteBuilder: r(
          "WAXMultiSiteWebWorkerV4HasteResponseControllerRouteBuilder",
        ),
      };
    function R(e) {
      var t = null,
        n = {
          onmessage: t,
          postMessage: function (n, r) {
            e.postMessage(n, r);
          },
          close: function () {
            e.terminate();
          },
        };
      return (
        e.addEventListener("message", function (e) {
          n.onmessage != null && n.onmessage(e);
        }),
        n
      );
    }
    function L() {
      var t,
        n = o("WAWebBackendWorkerBridge").createBridge([
          {
            namespace: "abPropsExposure",
            handlers: {
              recordExposure: function (t) {
                var e = t.configCode;
                o("WAWebABPropsCache").saveExposure(e);
              },
              recordJestE2ERead: function (t) {
                var e = t.line;
                o("WAWebABPropsJestE2EReadLog").recordABPropReadLineForJestE2E(
                  e,
                );
              },
            },
          },
          {
            namespace: "qpl",
            handlers: {
              dispatch: function (t) {
                return o("WAWebMainThreadQplHandler").handleQplBridgeMessage(t);
              },
            },
          },
          {
            namespace: "backendEventBus",
            handlers: {
              triggerAppStateSyncCompleted: function (t) {
                var e = t.collectionDetails;
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerAppStateSyncCompleted(e);
              },
              triggerLogout: function () {
                o("WAWebBackendEventBus").BackendEventBus.triggerLogout();
              },
              triggerRefreshQR: function () {
                o("WAWebBackendEventBus").BackendEventBus.triggerRefreshQR();
              },
              triggerInitialChatHistorySynced: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerInitialChatHistorySynced();
              },
              triggerRecentChatHistorySynced: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerRecentChatHistorySynced();
              },
              triggerFullChatHistorySynced: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerFullChatHistorySynced();
              },
              triggerCriticalSyncDone: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerCriticalSyncDone();
              },
              triggerStorageInitializationError: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerStorageInitializationError();
              },
              triggerSocketStreamDisconnected: function (t) {
                var e = t.reason;
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerSocketStreamDisconnected(e);
              },
              triggerOpenSocketStream: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerOpenSocketStream();
              },
              triggerReconnectSocket: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerReconnectSocket();
              },
              triggerSetSocketState: function (t) {
                var e = t.state;
                o("WAWebBackendEventBus").BackendEventBus.triggerSetSocketState(
                  e,
                );
              },
              triggerMainStreamModeReady: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerMainStreamModeReady();
              },
              triggerMainScreenStorageRestored: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerMainScreenStorageRestored();
              },
              triggerOfflineProcessReady: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerOfflineProcessReady();
              },
              triggerOfflineDeliveryEnd: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerOfflineDeliveryEnd();
              },
              triggerOfflineDeliveryStateReset: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerOfflineDeliveryStateReset();
              },
              triggerAbPropsUpdate: function (t) {
                o("WAWebBackendEventBus").BackendEventBus.triggerAbPropsUpdate(
                  t,
                );
              },
              triggerAbPropsLoaded: function () {
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerAbPropsLoaded();
              },
              triggerPrimaryFeaturesSynced: function (t) {
                var e = t.changedFeatures;
                o(
                  "WAWebBackendEventBus",
                ).BackendEventBus.triggerPrimaryFeaturesSynced(new Set(e));
              },
            },
          },
          {
            namespace: "mainthread_callbacks",
            handlers: {
              handleSingleMsg: function (t) {
                return (
                  o("WAWebApiHydrateWidsUtil").hydrateWids(t),
                  o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg(
                    babelHelpers.extends({}, t, {
                      newMsg: babelHelpers.extends({}, t.newMsg, {
                        id: r("WAWebMsgKey").from(t.newMsg.id),
                      }),
                    }),
                  )
                );
              },
              checkOrphanMutations: function (t) {
                var e = t.chatIds,
                  n = t.msgIds,
                  r = t.threadIds;
                return o(
                  "WAWebSyncdOrphanWorkerCompatible",
                ).checkOrphanMutations(n, e, r);
              },
              maybeInsertDebugPlaceholder: function (t) {
                return (
                  o("WAWebApiHydrateWidsUtil").hydrateWids(t),
                  o(
                    "WAWebMessageInsertDebugPlaceholderWorkerCompatible",
                  ).maybeInsertDebugPlaceholder(t)
                );
              },
              updateMmSignalSharingExpirationWindow: function (t) {
                var e = t.contextInfo,
                  n = t.msg;
                return (
                  o("WAWebApiHydrateWidsUtil").hydrateWids(n),
                  o(
                    "WAWebUpdateMmSignalSharingExpirationWindowWorkerCompatible",
                  ).updateMmSignalSharingExpirationWindow(n, e)
                );
              },
            },
          },
          {
            namespace: "mainthread_jobmanager",
            handlers: {
              fireAndForget: function (t) {
                o("WAWebPersistedJobManagerWorkerCompatible")
                  .getJobManager()
                  .fireAndForget(t);
              },
              waitUntilPersisted: function (t) {
                return o("WAWebPersistedJobManagerWorkerCompatible")
                  .getJobManager()
                  .waitUntilPersisted(t);
              },
              waitUntilCompleted: function (t) {
                return o("WAWebPersistedJobManagerWorkerCompatible")
                  .getJobManager()
                  .waitUntilCompleted(t);
              },
              loadAndRunJobFromId: function (t) {
                var e = t.jobId;
                return o("WAWebPersistedJobManagerWorkerCompatible")
                  .getJobManager()
                  .loadAndRunJobFromId(e);
              },
              deletePersistedJob: async function (t) {
                var e = t.jobId;
                await o("WAWebPersistedJobManagerWorkerCompatible")
                  .getJobManager()
                  .accessors.deletePersistedJob(e);
              },
              maybeCreateJob: function (t) {
                return o("WAWebPersistedJobManagerWorkerCompatible")
                  .getJobManager()
                  .accessors.maybeCreateJob(t);
              },
            },
          },
          {
            namespace: "mainthread_suspiciousLinkMetrics",
            handlers: {
              commit: o("WAWebSuspiciousLinkWam")
                .commitDedicatedSuspiciousLinkMetric,
            },
          },
          {
            namespace: "mainthread_crashlog",
            handlers: {
              sendLogs: function (t) {
                var e = t.options,
                  n = t.reason;
                return o("WAWebCrashlog").sendLogs(n, e);
              },
            },
          },
          {
            namespace: "mainthread_fblogger",
            handlers: {
              logFBError: o("WAWebFBLoggerWorker").logFBErrorFromWorker,
            },
          },
          {
            namespace: "mainthread_messagecache",
            handlers: {
              addMessages: function (t) {
                var e = t.flushImmediately,
                  n = t.messages;
                return (
                  o("WAWebApiHydrateWidsUtil").hydrateWids(n),
                  o("WAWebGetMessageCache").getMessageCache().addMessages(n, e)
                );
              },
              addAdditionalInfo: function (t) {
                var e = t.dangerouslyFlushImmediately,
                  n = t.info;
                o("WAWebGetMessageCache")
                  .getMessageCache()
                  .addAdditionalInfo(n, e);
              },
              createSnapshot: function () {
                o("WAWebGetMessageCache").getMessageCache().createSnapshot();
              },
              writeSignalState: function (t) {
                var e = t.snapshotInMemoryMode;
                return o("WAWebGetMessageCache")
                  .getMessageCache()
                  .writeSignalState(e);
              },
              checkpointQueueWait: function () {
                return o("WAWebGetMessageCache")
                  .getMessageCache()
                  .checkpointQueueWait();
              },
              checkpointQueueSize: function () {
                return o("WAWebGetMessageCache")
                  .getMessageCache()
                  .checkpointQueueSize();
              },
              size: function () {
                return o("WAWebGetMessageCache").getMessageCache().size();
              },
            },
          },
          {
            namespace: "mainthread_msgreporter",
            handlers: {
              startMarker: function (t) {
                var e = t.markerId,
                  n = t.stage,
                  r = o(
                    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
                  ).msgProcessReporter.startMarker(n);
                r && v.set(e, r);
              },
              endMarker: function (t) {
                var e = t.markerId,
                  n = v.get(e);
                n && (n(), v.delete(e));
              },
              activate: function (t) {
                var e = t.count;
                o(
                  "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
                ).msgProcessReporter.activate(e);
              },
            },
          },
          {
            namespace: "mainthread_identitychange",
            handlers: {
              handleNewIdentity: function (t) {
                var e = t.deviceWid,
                  n = t.offline;
                return (
                  o("WAWebApiHydrateWidsUtil").hydrateWids({ deviceWid: e }),
                  o("WAWebIdentityChangeApiWorkerCompatible").handleNewIdentity(
                    e,
                    n,
                  )
                );
              },
              clearDeviceRecordForIdentityChange: function (t) {
                return (
                  o("WAWebApiHydrateWidsUtil").hydrateWids(t),
                  o(
                    "WAWebIdentityChangeApiWorkerCompatible",
                  ).clearDeviceRecordForIdentityChange(t)
                );
              },
            },
          },
          {
            namespace: "mainthread_clockSkew",
            handlers: {
              setClockSkew: function (t) {
                var e = t.newClockSkew;
                o("WATimeUtils").setClockSkew(e);
              },
            },
          },
          {
            namespace: "mainthread_noiseInfo",
            handlers: {
              getNoiseInfo: function () {
                return o(
                  "WAWebNoiseInfoMainThread",
                ).noiseInfoMainThread.getNoiseInfo();
              },
              getNoiseInfoForLogin: function () {
                return o(
                  "WAWebNoiseInfoMainThread",
                ).noiseInfoMainThread.getNoiseInfoForLogin();
              },
              setCertificateChain: function (t) {
                var e = t.cert;
                return o(
                  "WAWebNoiseInfoMainThread",
                ).noiseInfoMainThread.setCertificateChain(e);
              },
            },
          },
          {
            namespace: "mainthread_userPrefsScreenLock",
            handlers: {
              getScreenLockEnabled: function () {
                return o(
                  "WAWebUserPrefsScreenLockMainThread",
                ).userPrefsScreenLockMainThread.getScreenLockEnabled();
              },
            },
          },
          {
            namespace: "mainthread_mediaHostsSync",
            handlers: {
              refresh: function () {
                o("WAWebMediaHosts")
                  .mediaHosts.forceRefresh(new AbortController().signal)
                  .catch(function (t) {
                    o("WALogger")
                      .ERROR(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "Failed to refresh media hosts: ",
                            "",
                          ])),
                        r("getErrorSafe")(t),
                      )
                      .sendLogs("media-hosts-refresh-failed");
                  });
              },
            },
          },
          {
            namespace: "mainthread_appTracker",
            handlers: {
              start: function (t) {
                var e = t.type,
                  n = o("WAWebAppTracker").AppTrackerType.cast(e);
                if (n == null) {
                  o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "Invalid app tracker type: ",
                          "",
                        ])),
                      e,
                    )
                    .sendLogs("invalid-app-tracker-type");
                  return;
                }
                o("WAWebAppTracker").AppTracker.start(n);
              },
              stop: function (t) {
                var e = t.type,
                  n = o("WAWebAppTracker").AppTrackerType.cast(e);
                if (n == null) {
                  o("WALogger")
                    .ERROR(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "Invalid app tracker type: ",
                          "",
                        ])),
                      e,
                    )
                    .sendLogs("invalid-app-tracker-type");
                  return;
                }
                o("WAWebAppTracker").AppTracker.stop(n);
              },
            },
          },
          {
            namespace: "mainthread_uploadmanager",
            handlers: {
              handleEncryptionStart: (t = o(
                "WAWebMainThreadUploadManagerHandler",
              )).handleEncryptionStart,
              handleEncryptionSuccess: t.handleEncryptionSuccess,
              handleStreamUploadStart: t.handleStreamUploadStart,
              handleArrayBufferCreated: t.handleArrayBufferCreated,
              handleCheckExistingSuccess: t.handleCheckExistingSuccess,
              handleCheckExistingError: t.handleCheckExistingError,
              handleUploadHostFound: t.handleUploadHostFound,
              handleUploadAttemptSuccess: t.handleUploadAttemptSuccess,
              handleUploadAttemptError: t.handleUploadAttemptError,
              handleUploadProgress: t.handleUploadProgress,
              handleUploadSuccess: t.handleUploadSuccess,
              handleUploadError: t.handleUploadError,
            },
          },
          {
            namespace: "userPrefsFromWorker",
            handlers: {
              syncSet: function (t) {
                var e = t.key,
                  n = t.value;
                o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.applySyncSet(
                  e,
                  n,
                );
              },
              syncRemove: function (t) {
                var e = t.key;
                o(
                  "WAWebUserPrefsIndexedDBStorage",
                ).userPrefsIdb.applySyncRemove(e);
              },
              syncClear: function () {
                o(
                  "WAWebUserPrefsIndexedDBStorage",
                ).userPrefsIdb.applySyncClear();
              },
              syncBulkSet: function (t) {
                var e = t.entries;
                for (var n of e) {
                  var r = n.key,
                    a = n.value;
                  o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.applySyncSet(
                    r,
                    a,
                  );
                }
              },
            },
          },
          {
            namespace: "mainthread_comms",
            handlers: {
              onStanzaFrameQueued: o("WAWebCommsWorkerProxy")
                .notifyStanzaFrameQueued,
              onSocketStateChange: function (t) {
                var e = t.isConnected,
                  n = t.socketId;
                o("WAWebCommsWorkerProxy").updateCommsProxySocketState(e, n);
              },
              handleStanza: async function (t) {
                var e = t.size,
                  n = t.socketId,
                  a = t.stanza,
                  i = t.workerGeneration,
                  l = o("WAWap").decodeDecompressedStanza(a),
                  s = await r("WAWebCommsHandleStanza")(l, n, e, i);
                if (s instanceof o("WAWap").WapNode) {
                  var u = o("WAWap").encodeStanza(s);
                  return o("WATransferableResult").withTransferables(u, [
                    u.buffer,
                  ]);
                }
                return s;
              },
              getRoutingInfo: function () {
                return o("WAWebUserPrefsMultiDevice").getRoutingInfo();
              },
            },
          },
          {
            namespace: "mainthread_passiveMode",
            handlers: {
              registerPassiveTasksForConnect: function () {
                return o(
                  "WAWebRegisterPassiveTasksForConnect",
                ).registerPassiveTasksForConnectMainThread.registerPassiveTasksForConnect();
              },
              shouldConnectAsPassiveMode: function () {
                return o(
                  "WAWebRegisterPassiveTasksForConnect",
                ).registerPassiveTasksForConnectMainThread.shouldConnectAsPassiveMode();
              },
            },
          },
          {
            namespace: "mainthread_clientPayload",
            handlers: {
              prepareClientPayloadForLogin: function (t) {
                var e = t.pull;
                return o(
                  "WAWebClientPayloadForLoginWorkerCompatible",
                ).prepareClientPayloadForLogin({ pull: e });
              },
            },
          },
          {
            namespace: "mainthread_pageloadqpl",
            handlers: {
              endPageLoadQpl: function (t) {
                var e = t.locale,
                  n = t.qrScreen,
                  r = t.qrScreenExperience;
                o("WAWebPageLoadLogging").endPageLoadQpl(n, r, e);
              },
              startPageLoadQplMeasure: function (t) {
                var e = t.measure;
                o("WAWebPageLoadLogging").startPageLoadQplMeasure(e);
              },
              endPageLoadQplMeasure: function (t) {
                var e = t.measure;
                o("WAWebPageLoadLogging").endPageLoadQplMeasure(e);
              },
              addPageLoadQplPoint: function (t) {
                var e = t.point;
                o("WAWebPageLoadLogging").addPageLoadQplPoint(e);
              },
              addPageLoadQplAnnotation: function (t) {
                var e = t.annotations;
                o("WAWebPageLoadLogging").addPageLoadQplAnnotation(e);
              },
              addPageLoadQplAnnotationNow: function (t) {
                var e = t.annotations;
                o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow(e);
              },
              incrementPageLoadQplSocketError: function () {
                o("WAWebPageLoadLogging").incrementPageLoadQplSocketError();
              },
              addPageLoadValidationData: function (t) {
                var e = t.data,
                  n = t.point;
                o("WAWebPageLoadLogging").addPageLoadValidationData(n, e);
              },
              setWamCompleteForValidation: function () {
                o("WAWebPageLoadLogging").setWamCompleteForValidation();
              },
            },
          },
          {
            namespace: "mainthread_offlineResume",
            handlers: {
              logHandshakeT: function (t) {
                var e = t.durationMs;
                o(
                  "WAWebWamOfflineResumeReporter",
                ).OfflineResumeReporter.logHandshakeT(e);
              },
            },
          },
        ]);
      return (
        n.setNamespaceHandler("event", function (e, t, n) {
          (new Set([
            "updateChatLimitSharing",
            "updateChatAcp2Setting",
            "chatCollectionAdd",
          ]).has(e) && o("WAWebApiHydrateWidsUtil").hydrateWids(t),
            n
              ? n(o("WAWebBackendApi").frontendSendAndReceive(e, t))
              : o("WAWebBackendApi").frontendFireAndForget(e, t));
        }),
        n.setNamespaceHandler("workerSafeEvent", function (e, t, n) {
          (e === "syncContactListJob" &&
            o("WAWebApiHydrateWidsUtil").hydrateWids(t),
            n
              ? n(o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(e, t))
              : o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(e, t));
        }),
        n
      );
    }
    var E = null,
      k = null,
      I = ["comms", "media"];
    function T(e, t) {
      e != null &&
        I.forEach(function (n) {
          var r = o("WACrossWorkerPortal").rejectPendingRequests(
            e,
            n,
            new (o("WAErrors").Disconnected)(t),
          );
          r > 0 &&
            (o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[",
                  "] failed ",
                  " in-flight request(s): ",
                  "",
                ])),
              n,
              r,
              t,
            ),
            D(n, r));
        });
    }
    function D(e, t) {
      e: {
        if (e === "comms") {
          r("WAWebODS").incr(
            "web.backend_worker.failed_pending_requests.comms",
            t,
          );
          break e;
        }
        if (e === "media") {
          r("WAWebODS").incr(
            "web.backend_worker.failed_pending_requests.media",
            t,
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    var x = 3,
      $ = 10,
      P = Promise.resolve();
    async function N(e) {
      return (
        (P = P.catch(r("WAWebNoop")).then(function () {
          return V(e);
        })),
        P
      );
    }
    var M = !1;
    function w() {
      M || ((M = !0), N());
    }
    function A() {
      r("justknobx")._("9181") && w();
    }
    var F,
      O,
      B = null,
      W = !1;
    function q() {
      (U(),
        F != null && F.abort(),
        o("WAWebCommsWorkerReady").setCommsWorkerReady(!1),
        T(k, "tab taken over"),
        O != null && O.terminate(),
        globalThis.navigator.locks != null &&
          globalThis.navigator.locks.request(
            y + "-kill-switch-lock",
            { steal: !0 },
            function () {
              return Promise.resolve();
            },
          ));
    }
    function U() {
      var e = B;
      e == null ||
        !e.isActive() ||
        (e.addPoint("worker_terminated_tab_takeover", {
          string: { worker_terminated_reason: "tab_takeover" },
        }),
        e.endCancel());
    }
    async function V(e) {
      var t, n;
      (o("WAWebPageLoadLogging").startPageLoadQplMeasure("backendWorker"),
        F != null && F.abort(),
        (F = new AbortController()));
      var a = (t = e == null ? void 0 : e.retryStart) != null ? t : 0,
        i =
          (n = e == null ? void 0 : e.qpl) != null
            ? n
            : o("QPLFlow").startQPLFlow(b, {
                annotations: {
                  bool: {
                    wa_web_media_wasm_worker_split: r("gkx")("24042"),
                    supportModule: r("supportsModuleWorker")(!1),
                    is_foreground: !document.hidden,
                  },
                  int: { retryStart: a },
                },
                timeoutInMs: 12e4,
              });
      B = i;
      try {
        i.addPoint("create_worker_start");
        var l = H(),
          s = r("justknobx")._("9038"),
          u = o("WebWorkerV4Resource").createDedicatedV4WebWorker(
            r("WAWebBackendWorkerV2Resource"),
            S,
            y,
            l,
            i,
            s,
          ),
          c = u.initReady,
          f = u.worker;
        (i.addAnnotations({ bool: { classic_worker: l, defer_tiers: s } }),
          (O = f),
          i.addPoint("worker_connect_start"),
          i.addPoint("worker_init_start"),
          i.addPoint("worker_ready_start"),
          await X(f, c, i),
          i.addPoint("worker_connect_end"));
        var g;
        o("WAWebBackendWorkerClient").isBackendWorkerBridgeReady()
          ? (g = await o("WAWebBackendWorkerClient").getBackendWorkerBridge())
          : (g = L());
        var h = R(f),
          v = k;
        ((k = o("WAWebBackendWorkerBridge").attachBridgeToPortal(g, h, [
          "businessBroadcastProAudience",
          "businessBroadcastStatusAudience",
          "businessBroadcastLastBroadcastAudience",
          "historySync",
          "labyrinthShadow",
          "deviceSync",
          "crypto",
          "media",
          "abProps",
          "backendEventBusSync",
          "userPrefs",
          "workerInit",
          "mediaHostsSync",
          "registrationState",
          "backgroundPauseSync",
          "crossPortalState",
          "comms",
        ])),
          T(v, "backend worker restarted"),
          z(),
          j(),
          K(),
          o("WAWebBackendWorkerClient")
            .getBackendWorkerBridge()
            .then(
              o("WAWebBackendWorkerBackgroundPauseSync")
                .setupBackendWorkerBackgroundPauseSync,
            )
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "Failed to set up background pause sync: ",
                      "",
                    ])),
                  r("getErrorSafe")(e),
                )
                .sendLogs("background-pause-sync-failed");
            }),
          o("WAWebBackendWorkerClient").setBackendWorkerBridge(g),
          i.addPoint("init_data"),
          o("WAWebBackendWorkerInitState")
            .sendInitState(g)
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "Failed to set worker init state: ",
                      "",
                    ])),
                  r("getErrorSafe")(e),
                )
                .sendLogs("backend-worker-init-state-failed");
            }),
          o("WAWebCommsWorkerProxy").rebuildCommsInRestartedWorker(),
          i.addPoint("create_worker_end"),
          i.endSuccess(),
          o("WAWebPageLoadLogging").endPageLoadQplMeasure("backendWorker"),
          o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "WAWebBackendWorker is initialised",
              ])),
          ),
          globalThis.navigator.locks != null &&
            globalThis.navigator.locks
              .request(
                y + "-kill-switch-lock",
                { signal: F.signal },
                function () {
                  (o("WAWebCommsWorkerReady").setCommsWorkerReady(!1),
                    T(k, "backend worker stopped"),
                    a < $ && N({ retryStart: a + 1 }));
                },
              )
              .catch(r("WAWebNoop")));
      } catch (t) {
        var E,
          I = r("getErrorSafe")(t);
        if (
          (G(I),
          globalThis.navigator.locks != null &&
            (await globalThis.navigator.locks.request(
              y + "-kill-switch-lock",
              { steal: !0 },
              function () {
                return Promise.resolve();
              },
            )),
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "WAWebBackendWorkerClient init fails",
                ])),
            )
            .catching(I)
            .sendLogs("main-thread-backend-worker-init-fails"),
          I.message.includes(C))
        ) {
          i.endFail("error", {
            string: {
              error: o("getSafeQplErrorMessage").getSafeQPLErrorMessage(t),
            },
          });
          return;
        }
        var D = (E = e == null ? void 0 : e.retryInit) != null ? E : 0;
        D < x && globalThis.navigator.locks != null
          ? (i.addPoint("retry_" + D), N({ qpl: i, retryInit: D + 1 }))
          : i.endFail("error", {
              string: {
                error: o("getSafeQplErrorMessage").getSafeQPLErrorMessage(t),
              },
            });
      }
    }
    function H() {
      return (
        W ||
        !r("supportsModuleWorker")(!1) ||
        (o("WAWebUA").UA.isFirefox &&
          parseInt(o("WAWebUA").UA.browserVersion.split(".")[0], 10) <= 115)
      );
    }
    function G(e) {
      (O != null && O.terminate(),
        e.message.startsWith(
          o("WAWebBackendWorkerInitErrorWatcher").BACKEND_WORKER_INIT_FAILED,
        ) && (W = !0));
    }
    function z() {
      o("WAWebBackendWorkerClient")
        .getBackendWorkerBridge()
        .then(function (e) {
          (E == null || E(),
            e.fireAndForget("mediaHostsSync", "snapshot", {
              data: o(
                "WAWebMediaHostsRawStateManager",
              ).mediaHostsRawStateManager.get(),
            }),
            (E = o(
              "WAWebMediaHostsRawStateManager",
            ).mediaHostsRawStateManager.onSet(function (t) {
              e.fireAndForget("mediaHostsSync", "snapshot", { data: t });
            })));
        })
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to set up media hosts sync: ",
                  "",
                ])),
              r("getErrorSafe")(e),
            )
            .sendLogs("media-hosts-sync-failed");
        });
    }
    function j() {
      o("WAWebBackendWorkerClient")
        .getBackendWorkerBridge()
        .then(function (e) {
          o("WACrossPortalStateBridge").startCrossPortalStateBridgeSync(
            e,
            "mainthread_crossPortalState",
            "crossPortalState",
          );
        })
        .catch(function (e) {
          o("WALogger")
            .ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to set up cross-portal state sync: ",
                  "",
                ])),
              r("getErrorSafe")(e),
            )
            .sendLogs("cross-portal-state-sync-failed");
        });
    }
    function K() {
      (window.addEventListener("online", Q),
        window.addEventListener("offline", Q),
        Q());
    }
    function Q() {
      o("WAWebNetworkStatusStateManager").browserOnLineStateManager.set(
        window.navigator.onLine,
      );
    }
    async function X(e, t, n) {
      var r = o(
          "WAWebBackendWorkerInitErrorWatcher",
        ).watchBackendWorkerInitErrors(e, n),
        a = r.dispose,
        i = r.initFailed,
        l = o(
          "WAWebBackendWorkerInitLivenessProbe",
        ).scheduleBackendWorkerInitLivenessProbe(n, y + "-kill-switch-lock");
      try {
        var s = Promise.all([
          t.then(function () {
            n.addPoint("worker_init_end");
          }),
          Y(e).then(function () {
            n.addPoint("worker_ready_end");
          }),
        ]);
        await Promise.race([s, i]);
      } finally {
        (a(), l());
      }
    }
    function Y(e) {
      return new Promise(function (t, n) {
        var r = function (a) {
          var o = a.data,
            i = o.message,
            l = o.type;
          l === "worker_setup" &&
            (e.removeEventListener("message", r),
            i === "worker_started" ? t() : i === "worker_failed" && n());
        };
        e.addEventListener("message", r);
      });
    }
    ((l.startBackendWorker = N),
      (l.ensureBackendWorkerStarted = w),
      (l.startBackendWorkerBeforeTabMutex = A),
      (l.terminateBackendWorker = q));
  },
  98,
);
