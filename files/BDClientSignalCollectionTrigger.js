__d(
  "BDClientSignalCollectionTrigger",
  [
    "BDClientConfig",
    "BDCollectionTypeEnum",
    "BDLoggingConstants",
    "BDOperationLogHelper",
    "BDServerConfig",
    "BDSignalBuffer",
    "BDSignalCollectorBase",
    "BDUtils",
    "BdPdcSignalsFalcoEvent",
    "SignalCollectionManager",
    "SignalValueContext",
    "StringSignalValueType",
    "WebStorage",
    "cr:8616",
    "getErrorSafe",
    "javascript-blowfish",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "BDClientSignalCollectionTrigger",
      u = "signal_flush_timestamp",
      c = !1,
      d = !1,
      m = !1,
      p = !1,
      _ = 0,
      f = 0,
      g = 0,
      h = 30,
      y = 5,
      C,
      b,
      v = o("BDUtils").uuid(),
      S = r("BDClientConfig").get(),
      R = Object.freeze({ NONE: 0, VITAL: 1, CRITICAL: 2 }),
      L = {
        startSignalCollection: async function (t) {
          if ((S.setSID(t.sid), !c)) {
            if (
              ((c = !0), o("BDServerConfig").parseConfig(t), !S.isParsingDone())
            ) {
              (o("BDOperationLogHelper").logError(
                s,
                o("BDLoggingConstants").OPERATIONS.PARSE_CONFIG_ERROR,
                { config: JSON.stringify(t) },
              ),
                (c = !1));
              return;
            }
            (t != null &&
              ((f = t.hbcbc && t.hbcbc > 0 ? t.hbcbc : f),
              (g = t.hbvbc && t.hbvbc > 0 ? t.hbvbc : g),
              (h = t.hbbi && t.hbbi > 0 ? t.hbbi : h)),
              L.startHeartbeatDelayed(),
              (b = new Promise(function (e, t) {
                try {
                  (S.getDynamicSignals().length > 0 &&
                    (L.collectDynamicSignals(),
                    o("BDOperationLogHelper").logInfo(
                      s,
                      o("BDLoggingConstants").OPERATIONS
                        .DYNAMIC_SIGNAL_COLLECTION_STARTED,
                      { ts: Date.now().toString() },
                    )),
                    S.getBiometricSignals().length > 0 &&
                      (L.collectBiometricSignals(),
                      o("BDOperationLogHelper").logInfo(
                        s,
                        o("BDLoggingConstants").OPERATIONS
                          .BIOMETRIC_SIGNAL_COLLECTION_STARTED,
                        { ts: Date.now().toString() },
                      )),
                    e());
                } catch (e) {
                  t(e);
                }
              })),
              await b,
              await L.startSignalPosting());
          }
          c &&
            !m &&
            !p &&
            y > 0 &&
            ((y -= 1),
            o("BDOperationLogHelper").logWarning(
              s,
              o("BDLoggingConstants").OPERATIONS.TRY_RESTARTING_HB,
            ),
            L.startHeartbeatDelayed());
        },
        retrieveSignals: async function () {
          (await b,
            await L.postSignals([
              r("BDCollectionTypeEnum").DYNAMIC,
              r("BDCollectionTypeEnum").BIOMETRIC,
              r("BDCollectionTypeEnum").STATIC,
            ]));
        },
        retrieveSignalsSkipLogging: async function () {
          (await b, await L.collectStaticSignals());
        },
        postSignals: async function (t) {
          (await L.collectStaticSignals(),
            L._postSignalsHelper(
              o("BDSignalBuffer").getSignalsAsJSONString(t),
              R.NONE,
            ) && L.setTimestampInStorage(Date.now(), u));
        },
        _postSignalsHelper: function (t, n) {
          if (t.length <= 2) return !1;
          var e = S.getConfigGenerationTimeStamp(),
            a = L.encryptDataUsingAsid(v, t),
            i = function () {
              return { asid: v, ct: e, sjd: a, sid: S.sid };
            },
            l = !1;
          try {
            (n === R.CRITICAL
              ? r("BdPdcSignalsFalcoEvent").logCritical(i)
              : n === R.VITAL
                ? r("BdPdcSignalsFalcoEvent").logImmediately(i)
                : r("BdPdcSignalsFalcoEvent").log(i),
              (l = !0));
          } catch (e) {
            var u = r("getErrorSafe")(e);
            (o("BDOperationLogHelper").logError(
              s,
              o("BDLoggingConstants").OPERATIONS.BANZAI_LOG_ERROR,
              { error: u.message },
            ),
              (l = !1));
          } finally {
            return l;
          }
        },
        getInitialVector: function (t) {
          if (t.length !== 16)
            return (
              o("BDOperationLogHelper").logError(
                s,
                o("BDLoggingConstants").OPERATIONS.INVALID_LENGTH,
              ),
              ""
            );
          for (var e = "", n = 0; n < 8; n++)
            e += String.fromCharCode(t.charCodeAt(n) ^ t.charCodeAt(8 + n));
          return e;
        },
        encryptDataUsingAsid: function (t, n) {
          if (t.length !== 36)
            return (
              o("BDOperationLogHelper").logError(
                s,
                o("BDLoggingConstants").OPERATIONS.INVALID_GUID,
              ),
              n
            );
          var e = t.slice(19, 23) + t.slice(24, 36),
            a = L.getInitialVector(e),
            i = new (r("javascript-blowfish"))(e, "cbc");
          return i.base64Encode(i.encrypt(n, a));
        },
        startSignalPosting: async function () {
          var e = L.getTimestampInStorage(u),
            t = Date.now() - e;
          t >= S.getAllTiersFlushDurationMs()
            ? await L.postSignalsIntermittently()
            : window.setTimeout(function () {
                L.postSignalsIntermittently();
              }, S.getAllTiersFlushDurationMs() - t);
        },
        postSignalsIntermittently: function () {
          (L.postSignals([r("BDCollectionTypeEnum").STATIC]),
            window.setInterval(function () {
              L.postSignals([
                r("BDCollectionTypeEnum").STATIC,
                r("BDCollectionTypeEnum").DYNAMIC,
                r("BDCollectionTypeEnum").BIOMETRIC,
              ]);
            }, S.getAllTiersFlushDurationMs()));
        },
        setTimestampInStorage: function (n, a) {
          var t = (e || (e = r("WebStorage"))).getLocalStorage();
          if (!t) {
            o("BDOperationLogHelper").logWarning(
              s,
              o("BDLoggingConstants").OPERATIONS.GET_LOCAL_STORAGE_ERROR,
            );
            return;
          }
          var i = e.setItemGuarded(t, a, n.toString());
          i != null &&
            o("BDOperationLogHelper").logWarning(
              s,
              o("BDLoggingConstants").OPERATIONS.WEB_STORAGE,
              { error: i.message },
            );
        },
        getTimestampInStorage: function (n) {
          var t = (e || (e = r("WebStorage"))).getLocalStorage();
          if (!t)
            return (
              o("BDOperationLogHelper").logWarning(
                s,
                o("BDLoggingConstants").OPERATIONS.GET_LOCAL_STORAGE_ERROR,
              ),
              0
            );
          var a = t.getItem(n);
          if (a == null) return 0;
          var i = Number.parseInt(a, 10);
          return Number.isFinite(i) ? i : 0;
        },
        resetHeartbeatStartedForTest: function () {
          ((m = !1), (p = !1));
        },
        startHeartbeatDelayed: function () {
          if (!(m || p)) {
            var e = L.getTimestampInStorage(L.HEARTBEAT_TIMESTAMP_STORAGE_KEY),
              t = Date.now() - e;
            try {
              t >= S.getHeartbeatIntervalMs()
                ? L.startHeartbeat()
                : (window.setTimeout(function () {
                    return L.startHeartbeat();
                  }, S.getHeartbeatIntervalMs() - t),
                  (p = !0));
            } catch (e) {
              var n = r("getErrorSafe")(e);
              o("BDOperationLogHelper").logError(
                s,
                o("BDLoggingConstants").OPERATIONS.HB_START_FAILURE,
                {
                  lastBeatSince: t.toString(),
                  hbi: S.getHeartbeatIntervalMs().toString(),
                  error: n.message,
                },
              );
            }
          }
        },
        HEARTBEAT_TIMESTAMP_STORAGE_KEY: "hb_timestamp",
        startHeartbeat: function () {
          !m &&
            S.getHeartbeatIntervalMs() > 0 &&
            (L.collectHeartbeatTimes(f, g),
            _ !== 0 &&
              (window.clearInterval(_),
              o("BDOperationLogHelper").logWarning(
                s,
                o("BDLoggingConstants").OPERATIONS.HB_ALREADY_RUNNING,
              )),
            (_ = window.setInterval(function () {
              return L.collectHeartbeatTimes(f, g);
            }, S.getHeartbeatIntervalMs())),
            (m = !0));
        },
        collectHeartbeatTimes: function (t, n) {
          (t <= 0 && n <= 0) ||
            (t > 0 && L.collectHeartbeat(R.CRITICAL),
            n > 0 && L.collectHeartbeat(R.VITAL),
            (t > 1 || n > 1) &&
              window.setTimeout(function () {
                return L.collectHeartbeatTimes(t - 1, n - 1);
              }, h * 1e3));
        },
        collectHeartbeat: function (t) {
          var e,
            n =
              S == null ||
              (e = S.getHeartbeatSignal()) == null ||
              (e = e.getSignalCollector()) == null
                ? void 0
                : e.executeSignalCollection();
          if (n == null) {
            o("BDOperationLogHelper").logError(
              s,
              o("BDLoggingConstants").OPERATIONS.HB_COLLECTION_FAILED,
              { urgency: t.toString() },
            );
            return;
          } else
            o("BDOperationLogHelper").logInfo(
              s,
              o("BDLoggingConstants").OPERATIONS.HB_COLLECTED,
              { urgency: t.toString() },
            );
          L.postHeartbeat(t, n) &&
            L.setTimestampInStorage(
              Date.now(),
              L.HEARTBEAT_TIMESTAMP_STORAGE_KEY,
            );
        },
        postHeartbeat: function (t, n) {
          var e = {};
          e[38001] = [n == null ? void 0 : n.valueOrError];
          var r = JSON.stringify(e);
          return L._postSignalsHelper(r, t);
        },
        collectStaticSignals: async function () {
          await L.collectSignalsOneTime(S.getStaticSignals());
        },
        collectDynamicSignals: function () {
          (L.stopDynamicSignalCollection(),
            (C = window.setInterval(async function () {
              await L.collectSignalsOneTime(S.getDynamicSignals());
            }, S.getPeriodicCollectionIntervalMs())));
        },
        collectBiometricSignals: function () {
          L.collectSignalsOneTime(S.getBiometricSignals());
        },
        stopDynamicSignalCollection: function () {
          C != null && (window.clearInterval(C), (C = null));
        },
        collectSignalsOneTime: async function (t) {
          await r("SignalCollectionManager").get().collectSignals(t);
        },
        startLoginTimeSignalCollection: async function (t) {
          if (
            !d &&
            ((d = !0),
            o("BDServerConfig").parseConfig(t),
            await L.collectSignalsOneTime(S.getDynamicSignals()),
            await L.collectSignalsOneTime(S.getBiometricSignals()),
            await L.collectSignalsOneTime(S.getStaticSignals()),
            n("cr:8616") != null)
          ) {
            var e = await n("cr:8616").genFingerprint();
            e != null && L.collectCipCanvasIDSignal(e);
          }
        },
        getSignalsAsJSONString: function () {
          return o("BDSignalBuffer").getSignalsAsJSONString([
            r("BDCollectionTypeEnum").DYNAMIC,
            r("BDCollectionTypeEnum").STATIC,
            r("BDCollectionTypeEnum").BIOMETRIC,
          ]);
        },
        collectCipCanvasIDSignal: function (t) {
          var e = S.getStaticSignals().find(function (e) {
            return e.signalType === 30109;
          });
          if (e != null) {
            var n = {
              valueOrError: new (r("StringSignalValueType"))(
                Date.now(),
                new (r("SignalValueContext"))(
                  r("BDSignalCollectorBase").getSanitizedURI(),
                ),
                t,
              ),
            };
            r("SignalCollectionManager").get().addSignalToBuffer(n, e);
          }
        },
      },
      E = L;
    l.default = E;
  },
  98,
);
