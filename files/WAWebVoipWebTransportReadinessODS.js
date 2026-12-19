__d(
  "WAWebVoipWebTransportReadinessODS",
  [
    "WALogger",
    "WAWebODS",
    "WAWebVoipCallStateUtils",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipPthreadHardening",
    "WAWebVoipWebTransportCallSummary",
    "WAWebVoipWebTransportDataChannelThreadManager",
    "WAWebVoipWorkerPolicy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      try {
        var r = self.navigator.hardwareConcurrency;
        if (
          t > 0 &&
          n ===
            o("WAWebVoipWebTransportCallSummary").WtFallbackReason
              .NoReadyDuringRingingTimeout &&
          r > 0 &&
          r <= 4 &&
          o("WAWebVoipCallStateUtils").isCallOutgoing(
            o("WAWebVoipLocalCallStateStore").getLocalCallState(),
          )
        ) {
          var a;
          u(
            (a = o(
              "WAWebVoipWebTransportDataChannelThreadManager",
            ).getWebTransportDataChannelThread()) == null
              ? void 0
              : a.isPthreadLoaded(),
          );
        }
      } catch (t) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: could not observe the worker at the WebTransport deadline",
            ])),
        );
      }
    }
    function u(e) {
      var t = o("WAWebVoipWorkerPolicy").getVoipWorkerPolicy();
      e == null ? c(t) : e ? d(t) : m(t);
    }
    function c(e) {
      e === 3
        ? r("WAWebODS").incr(
            "web.call.webtransport.ringing_deadline.low_cpu.shell.no_thread",
          )
        : e === 2
          ? r("WAWebODS").incr(
              "web.call.webtransport.ringing_deadline.low_cpu.staged.no_thread",
            )
          : o("WAWebVoipPthreadHardening").isVoipPoolHardeningEnabled()
            ? r("WAWebODS").incr(
                "web.call.webtransport.ringing_deadline.low_cpu.hardened.no_thread",
              )
            : r("WAWebODS").incr(
                "web.call.webtransport.ringing_deadline.low_cpu.unhardened.no_thread",
              );
    }
    function d(e) {
      e === 3
        ? r("WAWebODS").incr(
            "web.call.webtransport.ringing_deadline.low_cpu.shell.loaded",
          )
        : e === 2
          ? r("WAWebODS").incr(
              "web.call.webtransport.ringing_deadline.low_cpu.staged.loaded",
            )
          : o("WAWebVoipPthreadHardening").isVoipPoolHardeningEnabled()
            ? r("WAWebODS").incr(
                "web.call.webtransport.ringing_deadline.low_cpu.hardened.loaded",
              )
            : r("WAWebODS").incr(
                "web.call.webtransport.ringing_deadline.low_cpu.unhardened.loaded",
              );
    }
    function m(e) {
      e === 3
        ? r("WAWebODS").incr(
            "web.call.webtransport.ringing_deadline.low_cpu.shell.loading",
          )
        : e === 2
          ? r("WAWebODS").incr(
              "web.call.webtransport.ringing_deadline.low_cpu.staged.loading",
            )
          : o("WAWebVoipPthreadHardening").isVoipPoolHardeningEnabled()
            ? r("WAWebODS").incr(
                "web.call.webtransport.ringing_deadline.low_cpu.hardened.loading",
              )
            : r("WAWebODS").incr(
                "web.call.webtransport.ringing_deadline.low_cpu.unhardened.loading",
              );
    }
    l.logWtRingingDeadline = s;
  },
  98,
);
