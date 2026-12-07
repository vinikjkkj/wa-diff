__d(
  "WAWebVoipVideoRendererDecoderFallback",
  [
    "WALogger",
    "WAWebVoipSoftwareVideoCodecStack",
    "WAWebVoipVideoCodecFallback",
    "WAWebVoipWebCodecsDecoderFallback",
    "WAWebVoipWebCodecsDecoderFallbackWorkerEvent",
    "WAWebVoipWebCodecsDecoderODS",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 0,
      c = 0,
      d = new Map();
    function m(e, t) {
      var n = "main_thread_tile_" + u++;
      e.enableSoftwareFallback(function (e) {
        var r = new (o(
          "WAWebVoipWebCodecsDecoderFallback",
        ).WebCodecsDecoderFallback)(e, function (e) {
          (e.type === "software_frame_rendered" &&
            (t == null ? void 0 : t()) === !1) ||
            _(
              e,
              function () {
                return r.onSwitchFailed();
              },
              n,
            );
        });
        return r;
      });
    }
    function p(e, t, n, r) {
      _(
        o(
          "WAWebVoipWebCodecsDecoderFallbackWorkerEvent",
        ).fromDecoderFallbackWorkerEvent(e, window.performance.now() - t),
        n,
        r,
      );
    }
    function _(e, t, n) {
      e: {
        var r = e;
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "requested" &&
          "error" in r &&
          "failedAt" in r
        ) {
          var a = r.error,
            i = r.failedAt,
            l = ++c;
          (d.set(n, l),
            f({ error: a, failedAt: i, requester: n }).then(function (e) {
              !e && d.get(n) === l && (d.delete(n), t());
            }));
          break e;
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "software_frame_rendered"
        ) {
          g();
          break e;
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "stall_retried"
        ) {
          o("WAWebVoipWebCodecsDecoderODS").logWebCodecsDecoderStallRetry();
          break e;
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "released"
        ) {
          (d.delete(n),
            o("WAWebVoipSoftwareVideoCodecStack").releaseSoftwareCodecRequest(
              { codec: "decoder" },
              n,
            ));
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    async function f(t) {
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
    function g() {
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
    ((l.enableDecoderFallback = m),
      (l.handleDecoderFallbackWorkerEvent = p),
      (l.handleDecoderFallbackEvent = _));
  },
  98,
);
