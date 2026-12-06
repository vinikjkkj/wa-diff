__d(
  "WAWebVoipVideoRendererDecoderFallback",
  [
    "WALogger",
    "WAWebVoipVideoCodecFallback",
    "WAWebVoipWebCodecsDecoderFallback",
    "WAWebVoipWebCodecsDecoderFallbackWorkerEvent",
    "WAWebVoipWebCodecsDecoderODS",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e, t) {
      e.enableSoftwareFallback(function (e) {
        var n = new (o(
          "WAWebVoipWebCodecsDecoderFallback",
        ).WebCodecsDecoderFallback)(e, function (e) {
          (e.type === "software_frame_rendered" &&
            (t == null ? void 0 : t()) === !1) ||
            d(e, function () {
              return n.onSwitchFailed();
            });
        });
        return n;
      });
    }
    function c(e, t, n) {
      d(
        o(
          "WAWebVoipWebCodecsDecoderFallbackWorkerEvent",
        ).fromDecoderFallbackWorkerEvent(e, window.performance.now() - t),
        n,
      );
    }
    function d(e, t) {
      e: {
        var n = e;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "requested" &&
          "error" in n &&
          "failedAt" in n
        ) {
          var r = n.error,
            a = n.failedAt;
          m({ error: r, failedAt: a }).then(function (e) {
            e || t();
          });
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "software_frame_rendered"
        ) {
          p();
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.type === "stall_retried"
        ) {
          o("WAWebVoipWebCodecsDecoderODS").logWebCodecsDecoderStallRetry();
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    async function m(t) {
      try {
        return await o(
          "WAWebVoipVideoCodecFallback",
        ).onWebCodecsDecoderFallbackRequested(t);
      } catch (t) {
        return (
          o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: VideoRendererDecoderFallback: OpenH264 decoder request failed: ",
                "",
              ])),
            t,
          ),
          !1
        );
      }
    }
    function p() {
      try {
        o("WAWebVoipVideoCodecFallback").onSoftwareDecodedFrameAfterFallback();
      } catch (e) {
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: VideoRendererDecoderFallback: reporting the first OpenH264 frame failed: ",
              "",
            ])),
          e,
        );
      }
    }
    ((l.enableDecoderFallback = u),
      (l.handleDecoderFallbackWorkerEvent = c),
      (l.handleDecoderFallbackEvent = d));
  },
  98,
);
