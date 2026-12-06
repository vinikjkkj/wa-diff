__d(
  "WAWebVoipVideoCodecDebugInfo",
  [
    "WAWebVoipDynamicVideoCodecGate",
    "WAWebVoipSoftwareVideoCodecRequest",
    "WAWebVoipVideoCodecFallback",
    "WAWebVoipVideoRendererInterface",
    "WAWebVoipVideoRendererRegistry",
    "WAWebVoipWebCodecsEncoderState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "WebCodecs H264",
      s = "VoIP Stack (WASM)",
      u = "VoIP Stack (WASM, fallback)";
    function c() {
      var t,
        n = o(
          "WAWebVoipVideoRendererRegistry",
        ).videoRendererRegistry.getRendererType(),
        r =
          "Renderer: " +
          ((t = o(
            "WAWebVoipVideoRendererInterface",
          ).WAWebVoipVideoRendererType.getName(n)) != null
            ? t
            : "unknown") +
          "\n";
      return o("WAWebVoipDynamicVideoCodecGate").isDynamicVideoCodecEnabled()
        ? r +
            ("Decoder: " +
              d(n, o("WAWebVoipVideoCodecFallback").getDecoderFallbackState()) +
              "\n") +
            ("Camera encoder: " +
              m(
                o("WAWebVoipVideoCodecFallback").getEncoderInUse(
                  o("WAWebVoipSoftwareVideoCodecRequest")
                    .SOFTWARE_VIDEO_SOURCE_CAMERA,
                ),
              ) +
              "\n") +
            ("Screen share encoder: " +
              m(
                o("WAWebVoipVideoCodecFallback").getEncoderInUse(
                  o("WAWebVoipSoftwareVideoCodecRequest")
                    .SOFTWARE_VIDEO_SOURCE_SCREEN_SHARE,
                ),
              ) +
              "\n")
        : r +
            "Encoder: " +
            (o("WAWebVoipWebCodecsEncoderState").isWebCodecsEncoderEnabled()
              ? e
              : s) +
            "\n";
    }
    function d(t, n) {
      return n === "this_call"
        ? u
        : n === "earlier_call"
          ? s
          : n === "none"
            ? t ===
              o("WAWebVoipVideoRendererInterface").WAWebVoipVideoRendererType
                .WEBCODECS_H264
              ? e
              : s
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    n,
                );
              })();
    }
    function m(t) {
      return t === "webcodecs"
        ? e
        : t === "openh264"
          ? s
          : t === "openh264_fallback"
            ? u
            : t === "none"
              ? "not capturing"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    l.getVideoCodecDebugInfo = c;
  },
  98,
);
