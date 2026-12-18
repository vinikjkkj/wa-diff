__d(
  "WAWebVoipWebTransportPthreadPrewarm",
  [
    "WALogger",
    "WAWebNoop",
    "WAWebPonyfillsIdleCallback",
    "WAWebVoipGatingUtils",
    "WAWebVoipHiddenPrewarmIdleWork",
    "WAWebVoipInitEventEmitter",
    "WAWebVoipMainThreadLockFixes",
    "WAWebVoipMainThreadLockODS",
    "WAWebVoipPthreadGlueFailureTracker",
    "WAWebVoipWebTransportDataChannelThreadManager",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 0,
      u = null;
    function c(e) {
      var t = ++s;
      if (
        ((u = null),
        !(
          !o("WAWebVoipGatingUtils").isWebTransportEnabled() ||
          !o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled()
        ))
      ) {
        u = e;
        var n = o(
            "WAWebVoipWebTransportDataChannelThreadManager",
          ).getWebTransportWorkerGeneration(),
          a = function () {
            return (
              t === s &&
              n ===
                o(
                  "WAWebVoipWebTransportDataChannelThreadManager",
                ).getWebTransportWorkerGeneration()
            );
          },
          i =
            o("WAWebVoipMainThreadLockFixes").readMainThreadLockFix() &&
            !r("justknobx")._("7008");
        if (
          i &&
          !o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited()
        ) {
          (o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.once(
            "voipInitSuccess",
            function () {
              a() && d(a);
            },
          ),
            o("WAWebVoipMainThreadLockODS").logMainThreadLockPrewarmDeferred());
          return;
        }
        d(a);
      }
    }
    function d(e) {
      var t = function () {
        return m(e);
      };
      o("WAWebVoipHiddenPrewarmIdleWork").requestHiddenPrewarmIdleWork(
        "webtransport_pthread",
        t,
      ) || o("WAWebPonyfillsIdleCallback").requestIdleCallback(t);
    }
    function m(t) {
      var n = u;
      !t() ||
        n == null ||
        ((u = null),
        _() &&
          o("WAWebVoipWebTransportDataChannelThreadManager")
            .initWebTransportDataChannelWorker({ voipWasm: n, isCurrent: t })
            .catch(function (t) {
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: WebTransport pthread prewarm failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("webtransport-pthread-prewarm-failed");
            }));
    }
    function p(e) {
      return !o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.getIsVoipInited() || !_()
        ? r("WAWebNoop")
        : o(
            "WAWebVoipWebTransportDataChannelThreadManager",
          ).reserveWebTransportForIntent(e);
    }
    function _() {
      return (
        !o(
          "WAWebVoipPthreadGlueFailureTracker",
        ).hasTerminalPthreadGlueFailure() &&
        !o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.getDidVoipInitError() &&
        o("WAWebVoipGatingUtils").isWebCallingUiEnabled() &&
        o("WAWebVoipGatingUtils").isVoipDownloadEnabled() &&
        o("WAWebVoipGatingUtils").isWebTransportEnabled() &&
        o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled()
      );
    }
    ((l.scheduleWebTransportPthreadPrewarm = c),
      (l.prewarmVoipWorkerOnIntent = p));
  },
  98,
);
