__d(
  "WAWebVoipWebCodecsEncoderFormat",
  [
    "WAWebVoipMediaEnums",
    "WAWebVoipVideoCaptureOffThread",
    "WAWebVoipWebCodecsEncoderFallbackPolicy",
    "WAWebVoipWebCodecsEncoderRecovery",
    "WAWebVoipWebCodecsEncoderState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(e, t, n, r) {
      return e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1
        ? o("WAWebVoipWebCodecsEncoderState").getAv1CodecString(t, n, r)
        : o("WAWebVoipWebCodecsEncoderState").getH264CodecString(t, n, r);
    }
    function d(e) {
      var t = babelHelpers.extends(
        {
          codec: c(e.format, e.currentWidth, e.currentHeight, e.currentFps),
          width: e.currentWidth,
          height: e.currentHeight,
          bitrate: e.currentBitrate,
          framerate: e.currentFps,
          hardwareAcceleration: e.preferSoftwareEncoder
            ? "prefer-software"
            : o(
                "WAWebVoipWebCodecsEncoderState",
              ).getInitialHardwareAcceleration(),
        },
        e.realtimeLatency ? { latencyMode: "realtime" } : null,
        { bitrateMode: e.bitrateMode },
      );
      return e.format === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1
        ? e.preferSoftwareEncoder
          ? t
          : babelHelpers.extends({}, t, {
              hardwareAcceleration: "no-preference",
            })
        : babelHelpers.extends({}, t, { avc: { format: "annexb" } });
    }
    function m(t, n, r, a) {
      return a == null || a === r
        ? r
        : t == null ||
            !o(
              "WAWebVoipWebCodecsEncoderState",
            ).isWasmEncodedVideoFormatSupported(t, a)
          ? (o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " codec ",
                  " not supported by this WASM build, keeping ",
                  "",
                ])),
              n,
              a,
              r,
            ),
            r)
          : a;
    }
    function p(e, t) {
      var n = e.ctx,
        r = e.format,
        a = e.logPrefix,
        i = e.streamId,
        l = t.buildVideoEncoder,
        u = t.invalidateAndCloseEncoder;
      (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "",
            " switching codec ",
            " -> ",
            "",
          ])),
        a,
        n.format,
        r,
      ),
        (n.format = r),
        (n.requestKeyframe = !0),
        _(n));
      var c = n.encoder;
      if (
        (c != null && u(a, i, n, c),
        o("WAWebVoipWebCodecsEncoderRecovery").resetEncoderPendingState(n),
        !n.portDetached)
      ) {
        var m = null;
        try {
          ((m = l(i, n)), (n.encoder = m), m.configure(d(n)));
        } catch (e) {
          (m != null && u(a, i, n, m), f(n, a, e, t));
        }
      }
    }
    function _(e) {
      ((e.preferSoftwareEncoder = !1),
        o("WAWebVoipWebCodecsEncoderRecovery").resetEncoderFailureStreak(e),
        (e.fallbackRetries = babelHelpers.extends(
          {},
          o(
            "WAWebVoipWebCodecsEncoderFallbackPolicy",
          ).createEncoderFallbackRetries(),
          { realtimeRetried: e.fallbackRetries.realtimeRetried },
        )),
        (e.fallbackRecreateAtMs = null),
        (e.fallbackFirstFailureAt = null),
        (e.fallbackHardError = null));
    }
    function f(e, t, n, r) {
      var a = r.handleStreamFailureWithSoftwareCodecFallback,
        i = r.reportFedStreamFatalError;
      if (
        !a(e, {
          errorName: o("WAWebVoipWebCodecsEncoderRecovery").getErrorName(n),
          failedBeforeOutput: !0,
          logPrefix: t,
        })
      ) {
        var l = o(
          "WAWebVoipWebCodecsEncoderRecovery",
        ).recordFailureBeforeOutput(
          { ctx: e, error: n, logPrefix: t },
          function () {
            return o("WAWebVoipWebCodecsEncoderRecovery").recordEncoderFailure(
              e,
            );
          },
        );
        (l <=
          o("WAWebVoipWebCodecsEncoderRecovery")
            .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS &&
          i(e, o("WAWebVoipWebCodecsEncoderRecovery").getErrorName(n)),
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " encoder for new codec failed to configure, will attempt recovery (",
                "/",
                "): ",
                "",
              ])),
            t,
            l,
            o("WAWebVoipWebCodecsEncoderRecovery")
              .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS,
            n,
          ));
      }
    }
    ((l.getEncoderCodecString = c),
      (l.buildEncoderConfig = d),
      (l.resolveEncoderFormat = m),
      (l.switchEncoderFormat = p));
  },
  98,
);
