__d(
  "WAWebVoipWebCodecsEncoder",
  [
    "WAWebNoop",
    "WAWebUA",
    "WAWebVoipMediaEnums",
    "WAWebVoipPresentationFrameNormalizer",
    "WAWebVoipSelfPreviewSender",
    "WAWebVoipVideoCaptureOffThread",
    "WAWebVoipVideoFrameSourceRectProbe",
    "WAWebVoipWebCodecsEncodedFrameWasm",
    "WAWebVoipWebCodecsEncoderCrop",
    "WAWebVoipWebCodecsEncoderFallbackPolicy",
    "WAWebVoipWebCodecsEncoderFormat",
    "WAWebVoipWebCodecsEncoderRecovery",
    "WAWebVoipWebCodecsEncoderState",
    "WAWebVoipWebCodecsEncoderVoipParams",
    "WAWebVoipWebCodecsEncoderWatchdog",
    "WAWebVoipWebCodecsFaultInjection",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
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
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M,
      w,
      A,
      F,
      O,
      B,
      W,
      q,
      U,
      V,
      H,
      G,
      z,
      j,
      K,
      Q,
      X,
      Y,
      J,
      Z,
      ee,
      te,
      ne = new Map(),
      re = 5e3,
      oe = 150,
      ae = 2,
      ie = 4e3,
      le = 15e3,
      se = 1e3,
      ue = 2,
      ce = 1e3,
      de = 250,
      me = null,
      pe = !1,
      _e = !1,
      fe = null,
      ge = null,
      he = null;
    function ye(e) {
      return {
        encoder: null,
        frameCounter: 0,
        lastKeyFrameTime: 0,
        currentBitrate: 5e5,
        currentWidth: 640,
        currentHeight: 480,
        currentFps: 30,
        requestKeyframe: !1,
        rateControlInitialized: !1,
        fpsPacingCredit: 0,
        fpsPacingLastFrameTime: 0,
        fpsPacingDropCount: 0,
        fpsPacingEncodeCount: 0,
        encodeQueueFullDropCount: 0,
        encodeStartTimes: new Map(),
        outputWatchdogEnabled: e,
        outputWatchdog: new (o(
          "WAWebVoipWebCodecsEncoderWatchdog",
        ).WAWebVoipWebCodecsEncoderWatchdog)(),
        latencyMin: 1 / 0,
        latencyMax: 0,
        latencySum: 0,
        latencyCount: 0,
        latencyLastLogTime: 0,
        consecutiveEncoderFailures: 0,
        successfulOutputsSinceFailure: 0,
        recoveryOutputWindowStartTimeMs: 0,
        lastEncoderFailureTimeMs: 0,
        preferSoftwareEncoder: !1,
        bitrateMode: "variable",
        refreshBitrateOnResize: !1,
        keyframeIntervalMs: o("WAWebVoipWebCodecsEncoderVoipParams")
          .DEFAULT_KEYFRAME_INTERVAL_MS,
        portDetached: !1,
        portDetachedSinceMs: null,
        portDetachedLastWarnMs: 0,
        lastPortAvailable: !1,
        reattachFailures: 0,
        lastReattachFailureTime: 0,
        cropCanvas: null,
        cropCanvasCtx: null,
        consecutiveCropFailures: 0,
        isScreenShare: !1,
        realtimeLatency: !o(
          "WAWebVoipWebCodecsEncoderState",
        ).isFirefoxUserAgent(),
        fallbackRetries: o(
          "WAWebVoipWebCodecsEncoderFallbackPolicy",
        ).createEncoderFallbackRetries(),
        closedWithoutErrorSinceMs: null,
        fallbackRecreateAtMs: null,
        fallbackFirstFailureAt: null,
        fallbackHardError: null,
        format: o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264,
      };
    }
    function Ce(e) {
      return e
        ? o("WAWebVoipWebCodecsEncoderState").isFirefoxUserAgent()
          ? "singleDraw"
          : "visibleRect"
        : "twoStepDraw";
    }
    function be(e) {
      return e <= 0
        ? 0
        : Math.min(
            o("WAWebVoipWebCodecsEncoderRecovery")
              .WEBCODECS_ENCODER_RECOVERY_COOLDOWN_MS * Math.pow(2, e - 1),
            ie,
          );
    }
    function ve(t, n) {
      var r = "voip: [webcodec-encode][stream=" + t + "]",
        a = !1,
        i = fe != null ? fe : VideoEncoder,
        l = new i({
          output: function (s, u) {
            var i, c, d, m, p;
            if (n.encoder === l) {
              ((a = !0),
                o("WAWebVoipWebCodecsEncoderRecovery").recordEncoderOutput(n));
              var _ = n.encodeStartTimes.get(s.timestamp),
                f = 0;
              if (_ != null) {
                n.encodeStartTimes.delete(s.timestamp);
                var g = Date.now();
                if (
                  ((f = g - _),
                  (n.latencyMin = Math.min(n.latencyMin, f)),
                  (n.latencyMax = Math.max(n.latencyMax, f)),
                  (n.latencySum += f),
                  n.latencyCount++,
                  g - n.latencyLastLogTime >= re)
                ) {
                  var h =
                    n.latencyCount > 0
                      ? (n.latencySum / n.latencyCount).toFixed(1)
                      : "0";
                  (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " encode latency (5s): min=",
                        "ms max=",
                        "ms avg=",
                        "ms (",
                        " frames) pacing=",
                        "enc/",
                        "drop@",
                        "fps queueFullDrop=",
                        "",
                      ])),
                    r,
                    n.latencyMin,
                    n.latencyMax,
                    h,
                    n.latencyCount,
                    n.fpsPacingEncodeCount,
                    n.fpsPacingDropCount,
                    n.currentFps,
                    n.encodeQueueFullDropCount,
                  ),
                    (n.latencyMin = 1 / 0),
                    (n.latencyMax = 0),
                    (n.latencySum = 0),
                    (n.latencyCount = 0),
                    (n.fpsPacingEncodeCount = 0),
                    (n.fpsPacingDropCount = 0),
                    (n.encodeQueueFullDropCount = 0),
                    (n.latencyLastLogTime = g));
                }
              }
              var y =
                  (i =
                    u == null || (c = u.decoderConfig) == null
                      ? void 0
                      : c.codedWidth) != null
                    ? i
                    : n.currentWidth,
                C =
                  (d =
                    u == null || (m = u.decoderConfig) == null
                      ? void 0
                      : m.codedHeight) != null
                    ? d
                    : n.currentHeight,
                b =
                  (p = o(
                    "WAWebVoipVideoCaptureOffThread",
                  ).encodedFrameOrientations.get(s.timestamp)) != null
                    ? p
                    : o(
                        "WAWebVoipVideoCaptureOffThread",
                      ).getCurrentWorkerOrientation();
              lt(t, n, s, y, C, f, b);
            }
          },
          error: (function (e) {
            function t(t) {
              return e.apply(this, arguments);
            }
            return (
              (t.toString = function () {
                return e.toString();
              }),
              t
            );
          })(function (e) {
            if (!Le(n, l)) {
              o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " ignored fatal error from retired encoder: ",
                    "",
                  ])),
                r,
                e.message,
              );
              return;
            }
            if (
              !Ke(n, {
                errorName: e.name,
                failedBeforeOutput: !a,
                logPrefix: r,
              })
            ) {
              var t = a
                ? o("WAWebVoipWebCodecsEncoderRecovery").recordEncoderFailure(n)
                : o(
                    "WAWebVoipWebCodecsEncoderRecovery",
                  ).recordFailureBeforeOutput(
                    { ctx: n, error: e, logPrefix: r },
                    function () {
                      return o(
                        "WAWebVoipWebCodecsEncoderRecovery",
                      ).recordEncoderFailure(n);
                    },
                  );
              t <=
              o("WAWebVoipWebCodecsEncoderRecovery")
                .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS
                ? (Ye(n, e.name),
                  o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " encoder fatal error, will attempt recovery (",
                        "/",
                        "): ",
                        "",
                      ])),
                    r,
                    t,
                    o("WAWebVoipWebCodecsEncoderRecovery")
                      .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS,
                    e.message,
                  ))
                : t ===
                    o("WAWebVoipWebCodecsEncoderRecovery")
                      .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS +
                      1 &&
                  o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " encoder recovery exhausted after fatal error (",
                        " failures): ",
                        "",
                      ])),
                    r,
                    t,
                    e.message,
                  );
            }
          }),
        });
      return l;
    }
    function Se(e) {
      if (e == null) return null;
      var t = o("WAWebVoipWebCodecsFaultInjection").createWebCodecsFaultTrigger(
        e,
      );
      return new Proxy(VideoEncoder, {
        construct: function (n, r) {
          var e = r[0];
          return Re(n, e, t.createInstance());
        },
      });
    }
    function Re(e, t, n) {
      var r = new e({
          error: t.error,
          output: function (r, o) {
            n.deliversOutput() && t.output(r, o);
          },
        }),
        o = r.configure.bind(r),
        a = r.encode.bind(r);
      return (
        Object.defineProperties(r, {
          configure: {
            value: function (a) {
              return n.configure(
                r,
                function () {
                  return o(a);
                },
                t.error,
              );
            },
          },
          encode: {
            value: function (o, i) {
              n.takeInput(r, t.error) && a(o, i);
            },
          },
        }),
        r
      );
    }
    function Le(e, t) {
      return e.encoder !== t
        ? !1
        : ((e.encoder = null),
          (e.closedWithoutErrorSinceMs = null),
          e.encodeStartTimes.clear(),
          !0);
    }
    function Ee(e, t) {
      try {
        e.state !== "closed" && e.close();
      } catch (e) {
        t == null || t(e);
      }
    }
    function ke(e, t) {
      if (
        (e.encodeStartTimes.set(t, Date.now()),
        !(e.encodeStartTimes.size <= oe))
      ) {
        var n = e.encodeStartTimes.keys().next().value;
        n != null && e.encodeStartTimes.delete(n);
      }
    }
    function Ie(e, t) {
      if (t.outputWatchdogEnabled) {
        var n = t.outputWatchdog.recordFrameSubmitted(
          t.currentFps,
          self.performance.now(),
        );
        n != null && Te(e, t, n);
      }
    }
    function Te(e, t, n) {
      var r = t.encoder;
      if (r != null) {
        var a = "voip: [webcodec-encode][stream=" + e + "]";
        if (
          (Le(t, r),
          Ke(t, { errorName: "stall", failedBeforeOutput: !1, logPrefix: a }))
        ) {
          Ee(r);
          return;
        }
        var i = o("WAWebVoipWebCodecsEncoderRecovery").recordEncoderFailure(t);
        (Ee(r),
          i <=
          o("WAWebVoipWebCodecsEncoderRecovery")
            .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS
            ? (Ye(t, "stall"),
              o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " encoder output stalled after ",
                    " frames, will attempt recovery (",
                    "/",
                    ")",
                  ])),
                a,
                n,
                i,
                o("WAWebVoipWebCodecsEncoderRecovery")
                  .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS,
              ))
            : i ===
                o("WAWebVoipWebCodecsEncoderRecovery")
                  .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS +
                  1 &&
              o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " encoder recovery exhausted after output stalled for ",
                    " frames (",
                    " failures)",
                  ])),
                a,
                n,
                i,
              ));
      }
    }
    function De(e) {
      var t = ne.get(e);
      if ((t == null ? void 0 : t.encoder) != null) {
        var n = t.encoder;
        (Le(t, n),
          o("WAWebVoipWebCodecsEncoderRecovery").resetEncoderPendingState(t),
          Ee(n));
      }
      ne.delete(e);
    }
    function xe() {
      for (var e of Array.from(ne.keys())) De(e);
      (o("WAWebVoipWebCodecsEncoderCrop").resetEncoderCropState(),
        o(
          "WAWebVoipPresentationFrameNormalizer",
        ).resetPresentationFrameNormalizer(),
        (we = null));
    }
    function $e(e, t) {
      var n = t.encoder;
      if (n != null) {
        if (n.state === "configured") return n;
        if (Pe(t, n)) return null;
        var r = n.state;
        if (
          (Le(t, n),
          Ee(n),
          Ke(t, {
            errorName: "encoder_" + r,
            failedBeforeOutput: !1,
            logPrefix: "voip: [webcodec-encode][stream=" + e + "]",
          }))
        )
          return null;
        var a = r === "closed",
          i = o("WAWebVoipWebCodecsEncoderRecovery").recordEncoderFailure(t, a);
        return (
          i <=
          o("WAWebVoipWebCodecsEncoderRecovery")
            .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS
            ? (Ye(t, "encoder_" + r),
              o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [webcodec-encode][stream=",
                    "] encoder is ",
                    ", will attempt recovery (",
                    "/",
                    ")",
                  ])),
                e,
                r,
                i,
                o("WAWebVoipWebCodecsEncoderRecovery")
                  .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS,
              ))
            : i ===
                o("WAWebVoipWebCodecsEncoderRecovery")
                  .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS +
                  1 &&
              o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [webcodec-encode][stream=",
                    "] encoder recovery exhausted after encoder entered ",
                    " state (",
                    " failures)",
                  ])),
                e,
                r,
                i,
              ),
          null
        );
      }
      return o("WAWebVoipWebCodecsEncoderRecovery").canAttemptEncoderRecovery(t)
        ? Ne(e, t)
        : null;
    }
    function Pe(e, t) {
      var n;
      if (
        t.state !== "closed" ||
        !o("WAWebVoipWebCodecsEncoderRecovery").isSoftwareCodecFallbackEnabled()
      )
        return !1;
      var r = self.performance.now(),
        a = (n = e.closedWithoutErrorSinceMs) != null ? n : r;
      return ((e.closedWithoutErrorSinceMs = a), r - a < de);
    }
    function Ne(e, t) {
      var n = "voip: [webcodec-encode][stream=" + e + "]";
      o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
        f ||
          (f = babelHelpers.taggedTemplateLiteralLoose([
            "",
            " recreating encoder (failures=",
            ", backend=",
            ")",
          ])),
        n,
        t.consecutiveEncoderFailures,
        t.preferSoftwareEncoder ? "software" : "hardware",
      );
      var r = null;
      t.fallbackRecreateAtMs = null;
      try {
        return (
          (r = ve(e, t)),
          (t.encoder = r),
          r.configure(
            o("WAWebVoipWebCodecsEncoderFormat").buildEncoderConfig(t),
          ),
          o("WAWebVoipWebCodecsEncoderRecovery").resetEncoderPendingState(t),
          (t.requestKeyframe = !0),
          r
        );
      } catch (e) {
        return (r != null && (Le(t, r), Ee(r)), Me(t, n, e), null);
      }
    }
    function Me(e, t, n) {
      if (
        !Ke(e, {
          errorName: o("WAWebVoipWebCodecsEncoderRecovery").getErrorName(n),
          failedBeforeOutput: !0,
          logPrefix: t,
        })
      ) {
        var r = o(
          "WAWebVoipWebCodecsEncoderRecovery",
        ).recordFailureBeforeOutput(
          { ctx: e, error: n, logPrefix: t },
          function () {
            return o("WAWebVoipWebCodecsEncoderRecovery").recordEncoderFailure(
              e,
            );
          },
        );
        r <=
        o("WAWebVoipWebCodecsEncoderRecovery")
          .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS
          ? (Ye(e, o("WAWebVoipWebCodecsEncoderRecovery").getErrorName(n)),
            o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encoder recovery failed (",
                  "/",
                  "): ",
                  "",
                ])),
              t,
              r,
              o("WAWebVoipWebCodecsEncoderRecovery")
                .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS,
              n,
            ))
          : r ===
              o("WAWebVoipWebCodecsEncoderRecovery")
                .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS +
                1 &&
            o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encoder recovery exhausted after configure failure (",
                  " failures): ",
                  "",
                ])),
              t,
              r,
              n,
            );
      }
    }
    var we = null;
    function Ae(e, t, n) {
      var r = o(
          "WAWebVoipPresentationFrameNormalizer",
        ).getPresentationFrameTransformDiagnostics(e, t, n),
        a = r.message,
        i = r.signature;
      i !== we &&
        ((we = i),
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          y || (y = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
          a,
        ));
    }
    function Fe(e, t) {
      if (t.encodeQueueSize >= ae) return (e.encodeQueueFullDropCount++, !1);
      var n = Date.now(),
        r = e.fpsPacingLastFrameTime > 0 ? n - e.fpsPacingLastFrameTime : 0;
      e.fpsPacingLastFrameTime = n;
      var o = Math.max(e.currentFps, 1);
      return (
        r > 0 && r < 1e3
          ? (e.fpsPacingCredit += (o * r) / 1e3)
          : (e.fpsPacingCredit = 1),
        e.fpsPacingCredit < 1
          ? (e.fpsPacingDropCount++, !1)
          : ((e.fpsPacingCredit -= 1),
            (e.fpsPacingCredit = Math.min(e.fpsPacingCredit, 1)),
            e.fpsPacingEncodeCount++,
            !0)
      );
    }
    function Oe(e, t) {
      return Math.floor(e / Math.pow(2, t)) % 2 === 1;
    }
    function Be(e) {
      var t = Date.now(),
        n = t - e.lastKeyFrameTime;
      return (
        e.requestKeyframe || n > e.keyframeIntervalMs || e.frameCounter === 0
      );
    }
    function We(e) {
      return (function (e) {
        return e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264
          ? o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264
          : e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1
            ? o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1
            : null;
      })(o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.cast(e));
    }
    function qe(e) {
      var t = e.streamId,
        n = "voip: [webcodec-encode][stream=" + t + "]",
        r = ne.get(t);
      (r == null && (r = ze({ logPrefix: n, params: e, streamId: t })),
        (r.isScreenShare = e.isScreenShare));
      var a = r.bitrateMode;
      if (!r.rateControlInitialized) {
        r.rateControlInitialized = !0;
        var i = e.isScreenShare || _e;
        ((r.bitrateMode = o(
          "WAWebVoipWebCodecsEncoderVoipParams",
        ).getEncoderBitrateMode(me, i, r.consecutiveEncoderFailures > 0)),
          (r.refreshBitrateOnResize = o(
            "WAWebVoipWebCodecsEncoderVoipParams",
          ).shouldRefreshBitrateOnResize(me)),
          (r.keyframeIntervalMs = o(
            "WAWebVoipWebCodecsEncoderVoipParams",
          ).getKeyframeIntervalMs(me, i)),
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " rate control initialized, encoding can begin: bitrateMode=",
                " keyframeIntervalMs=",
                "",
              ])),
            n,
            r.bitrateMode,
            r.keyframeIntervalMs,
          ));
      }
      var l = o("WAWebVoipWebCodecsEncoderCrop").toEven(e.targetWidth),
        s = o("WAWebVoipWebCodecsEncoderCrop").toEven(e.targetHeight),
        u = Math.max(e.targetFps, 1),
        c = l !== r.currentWidth || s !== r.currentHeight,
        d =
          r.bitrateMode !== a ||
          c ||
          e.targetBitrateBps !== r.currentBitrate ||
          u !== r.currentFps;
      (e.requestKeyframe || c) && (r.requestKeyframe = !0);
      var m = r.currentBitrate,
        p = r.currentWidth,
        _ = r.currentHeight,
        f = r.currentFps;
      ((r.currentBitrate = e.targetBitrateBps),
        (r.currentWidth = l),
        (r.currentHeight = s),
        (r.currentFps = u),
        Ue({
          ctx: r,
          format: o("WAWebVoipWebCodecsEncoderFormat").resolveEncoderFormat(
            me,
            n,
            r.format,
            e.codec,
          ),
          logPrefix: n,
          needsReconfigure: d,
          prev: { bitrate: m, bitrateMode: a, fps: f, height: _, width: p },
          resolutionChanged: c,
          streamId: t,
        }));
    }
    function Ue(e) {
      var t = e.ctx,
        n = e.format,
        r = e.logPrefix,
        a = e.needsReconfigure,
        i = e.prev,
        l = e.resolutionChanged,
        s = e.streamId;
      if (n !== t.format) {
        o("WAWebVoipWebCodecsEncoderFormat").switchEncoderFormat(
          { ctx: t, format: n, logPrefix: r, streamId: s },
          {
            buildVideoEncoder: ve,
            handleStreamFailureWithSoftwareCodecFallback: Ke,
            invalidateAndCloseEncoder: ot,
            reportFedStreamFatalError: Ye,
          },
        );
        return;
      }
      a &&
        Ve({
          ctx: t,
          logPrefix: r,
          prev: i,
          resolutionChanged: l,
          streamId: s,
        });
    }
    function Ve(e) {
      var t = e.ctx,
        n = e.logPrefix,
        r = e.prev,
        a = e.resolutionChanged,
        i = e.streamId,
        l = t.encoder;
      if (!(l == null || l.state !== "configured")) {
        if (a && He(t)) {
          (ot(n, i, t, l), Ne(i, t));
          return;
        }
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          b ||
            (b = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " reconfiguring: ",
              "x",
              " bitrate=",
              " fps=",
              "",
            ])),
          n,
          t.currentWidth,
          t.currentHeight,
          t.currentBitrate,
          t.currentFps,
        );
        try {
          Ge({
            change: {
              resized: a && t.bitrateMode === r.bitrateMode,
              prevCodec: o(
                "WAWebVoipWebCodecsEncoderFormat",
              ).getEncoderCodecString(t.format, r.width, r.height, r.fps),
            },
            ctx: t,
            encoder: l,
            logPrefix: n,
          });
        } catch (e) {
          ((t.currentBitrate = r.bitrate),
            (t.currentWidth = r.width),
            (t.currentHeight = r.height),
            (t.currentFps = r.fps),
            (t.bitrateMode = r.bitrateMode),
            o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " reconfigure failed: ",
                  "",
                ])),
              n,
              e,
            ));
        }
      }
    }
    function He(e) {
      return (
        e.preferSoftwareEncoder &&
        e.format === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264 &&
        !e.isScreenShare &&
        !_e &&
        o("WAWebUA").UA.isBlink &&
        o("WAWebVoipWebCodecsEncoderRecovery").isSoftwareCodecFallbackEnabled()
      );
    }
    function Ge(e) {
      var t = e.change,
        n = e.ctx,
        r = e.encoder,
        a = e.logPrefix,
        i = o("WAWebVoipWebCodecsEncoderFormat").buildEncoderConfig(n);
      if ((r.configure(i), !(!t.resized || !n.refreshBitrateOnResize)))
        try {
          var l = o(
            "WAWebVoipWebCodecsEncoderVoipParams",
          ).getBitrateRefreshAfterResize(
            t.prevCodec,
            i.codec,
            n.currentBitrate,
          );
          l != null &&
            (r.configure(babelHelpers.extends({}, i, { bitrate: l })),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " re-applied bitrate after resize",
                ])),
              a,
            ));
        } catch (e) {
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            R ||
              (R = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " bitrate refresh failed: ",
                "",
              ])),
            a,
            e,
          );
        }
    }
    function ze(e) {
      var t = e.logPrefix,
        n = e.params,
        r = e.streamId,
        a = ye(pe);
      if (
        ((a.isScreenShare = n.isScreenShare),
        ne.set(r, a),
        me == null || r <= 0)
      )
        return a;
      try {
        return (
          (a.currentBitrate = n.targetBitrateBps),
          (a.currentWidth = o("WAWebVoipWebCodecsEncoderCrop").toEven(
            n.targetWidth,
          )),
          (a.currentHeight = o("WAWebVoipWebCodecsEncoderCrop").toEven(
            n.targetHeight,
          )),
          (a.currentFps = Math.max(n.targetFps, 1)),
          (a.format = o("WAWebVoipWebCodecsEncoderFormat").resolveEncoderFormat(
            me,
            t,
            a.format,
            n.codec,
          )),
          (a.encoder = ve(r, a)),
          a.encoder.configure(
            o("WAWebVoipWebCodecsEncoderFormat").buildEncoderConfig(a),
          ),
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            L ||
              (L = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " encoder created and configured: ",
                "x",
                " ",
                "bps ",
                "fps",
              ])),
            t,
            a.currentWidth,
            a.currentHeight,
            a.currentBitrate,
            a.currentFps,
          ),
          a
        );
      } catch (e) {
        return (a.encoder != null && ot(t, r, a, a.encoder), Je(a, t, e), a);
      }
    }
    function je(e) {
      var t = e.ctx,
        n = e.error,
        r = e.logPrefix,
        a = e.streamId;
      if (
        !o("WAWebVoipWebCodecsEncoderRecovery").isSoftwareCodecFallbackEnabled()
      )
        throw (De(a), n);
      (t.encoder != null && ot(r, a, t, t.encoder), Je(t, r, n));
    }
    function Ke(e, t) {
      return o(
        "WAWebVoipWebCodecsEncoderRecovery",
      ).isSoftwareCodecFallbackEnabled()
        ? Xe(e, Qe())
          ? o(
              "WAWebVoipWebCodecsEncoderRecovery",
            ).handleFailureWithSoftwareCodecFallback(e, t)
          : (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " ignoring an encoder failure on a stream this capture does not feed",
                ])),
              t.logPrefix,
            ),
            !0)
        : !1;
    }
    function Qe() {
      for (var e of ne.values()) if (e.isScreenShare) return !0;
      return !1;
    }
    function Xe(e, t) {
      return _e ? !t || e.isScreenShare : !e.isScreenShare;
    }
    function Ye(e, t) {
      Xe(e, Qe()) &&
        o("WAWebVoipWebCodecsEncoderRecovery").reportEncoderFatalError(t, _e);
    }
    function Je(e, t, n) {
      if (
        !Ke(e, {
          errorName: o("WAWebVoipWebCodecsEncoderRecovery").getErrorName(n),
          failedBeforeOutput: !0,
          logPrefix: t,
        })
      ) {
        var r = o(
          "WAWebVoipWebCodecsEncoderRecovery",
        ).recordFailureBeforeOutput(
          { ctx: e, error: n, logPrefix: t },
          function () {
            return o("WAWebVoipWebCodecsEncoderRecovery").recordEncoderFailure(
              e,
            );
          },
        );
        (r <=
          o("WAWebVoipWebCodecsEncoderRecovery")
            .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS &&
          Ye(e, o("WAWebVoipWebCodecsEncoderRecovery").getErrorName(n)),
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " initial encoder configuration failed, will attempt recovery (",
                "/",
                "): ",
                "",
              ])),
            t,
            r,
            o("WAWebVoipWebCodecsEncoderRecovery")
              .WEBCODECS_ENCODER_MAX_RECOVERY_ATTEMPTS,
            n,
          ));
      }
    }
    async function Ze(e) {
      await et(e, ue);
      for (var t of tt()) {
        var n = t.ctx,
          r = t.encoder,
          o = t.streamId;
        ot(e, o, n, r);
      }
      ne.clear();
    }
    async function et(e, t) {
      if (!(t <= 0)) {
        var n = tt();
        n.length !== 0 &&
          (await Promise.all(
            n.map(function (t) {
              var n = t.ctx,
                r = t.encoder,
                o = t.streamId;
              return nt(e, o, n, r);
            }),
          ),
          await et(e, t - 1));
      }
    }
    function tt() {
      var e = [];
      for (var t of ne) {
        var n = t[0],
          r = t[1];
        r.encoder != null &&
          e.push({ streamId: n, ctx: r, encoder: r.encoder });
      }
      return e;
    }
    async function nt(e, t, n, r) {
      if (r.state === "configured")
        try {
          await at(r);
        } catch (n) {
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " error flushing encoder stream=",
                ": ",
                "",
              ])),
            e,
            t,
            n,
          );
        }
      ot(e, t, n, r);
    }
    function rt() {
      return new Promise(function (e) {
        var t = function () {
          o("WAWebVoipVideoCaptureOffThread").getStopCapture()
            ? e()
            : globalThis.setTimeout(t, 200);
        };
        t();
      });
    }
    function ot(e, t, n, r) {
      (Le(n, r),
        Ee(r, function (n) {
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            T ||
              (T = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " error closing encoder stream=",
                ": ",
                "",
              ])),
            e,
            t,
            n,
          );
        }));
    }
    async function at(e) {
      var t = e.flush();
      t.catch(r("WAWebNoop"));
      var n = null,
        o = new Promise(function (e, t) {
          n = globalThis.setTimeout(function () {
            t(r("err")("encoder flush timed out after " + ce + "ms"));
          }, ce);
        });
      try {
        await Promise.race([t, o]);
      } finally {
        n != null && globalThis.clearTimeout(n);
      }
    }
    async function it(e, t, n, r) {
      r === void 0 && (r = {});
      var a = r,
        i = a.enableOutputWatchdog,
        l = i === void 0 ? !1 : i,
        s = a.encoderFault,
        u = a.fallbackToSoftwareCodec,
        c = u === void 0 ? !1 : u,
        d = a.initialOrientationValue,
        m = a.isScreenShare,
        p = m === void 0 ? !1 : m,
        _ = a.normalizeVideoElementPresentationFrames,
        f = _ === void 0 ? !1 : _,
        g = a.selfPreviewVideoFrame,
        h = g === void 0 ? !1 : g,
        y = a.videoElementCapture,
        C = y === void 0 ? !1 : y,
        b = "voip: [webcodec-encode]";
      try {
        var v = async function (r, a) {
          var e = f ? a : void 0,
            i = o("WAWebVoipVideoCaptureOffThread").getFrameOrientation(r, e),
            l = o(
              "WAWebVoipPresentationFrameNormalizer",
            ).preparePresentationFrame({
              frame: r,
              frameMetadata: e,
              isScreenShare: p,
              normalizationEnabled: f,
              requestedHeight: t.height,
              requestedWidth: t.width,
            }),
            s = l.frame;
          try {
            (e != null && Ae(r, e, l),
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.videoCaptureFrameTick());
            var u = s.displayWidth,
              c = s.displayHeight;
            if (
              (!p &&
                (u !== k || c !== I) &&
                (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                  M ||
                    (M = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " camera capture size changed: ",
                      "x",
                      " -> ",
                      "x",
                      "",
                    ])),
                  b,
                  k,
                  I,
                  u,
                  c,
                ),
                n.setVideoPreviewSize(u, c),
                (k = u),
                (I = c)),
              p &&
                (u !== k || c !== I) &&
                ((k = u),
                (I = c),
                o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                  w ||
                    (w = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " screen share capture size changed: ",
                      "x",
                      "",
                    ])),
                  b,
                  u,
                  c,
                ),
                n.setScreenShareCaptureSize(u, c)),
              T < K)
            ) {
              var d, m, _, g, h;
              (T++,
                o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                  A ||
                    (A = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " frame[",
                      "] format=",
                      " coded=",
                      "x",
                      " display=",
                      "x",
                      " colorSpace=",
                      "/",
                      "",
                    ])),
                  b,
                  T,
                  (d = s.format) != null ? d : "null",
                  s.codedWidth,
                  s.codedHeight,
                  s.displayWidth,
                  s.displayHeight,
                  (m = (_ = s.colorSpace) == null ? void 0 : _.primaries) !=
                    null
                    ? m
                    : "unknown",
                  (g = (h = s.colorSpace) == null ? void 0 : h.transfer) != null
                    ? g
                    : "unknown",
                ));
            }
            var y = {
              frame: s,
              isScreenShare: p,
              logDiagnostics: T < K,
              logPrefix: b,
              orientation: i,
            };
            (Q.trySendVideoFrame(r, y) || (await Q.sendBytes(y)),
              o("WAWebVoipVideoCaptureOffThread").encodedFrameOrientations.set(
                s.timestamp,
                i,
              ));
            var C = n.getEncodedVideoPortMask(),
              v = n.getEncodedVideoPausedStreamMask();
            for (var S of ne) {
              var L = S[0],
                E = S[1],
                D = Oe(C, L);
              if (D)
                E.portDetached
                  ? ((E.lastPortAvailable = !0), st(L, E, b))
                  : (E.lastPortAvailable = !0);
              else {
                if (
                  (o(
                    "WAWebVoipWebCodecsEncoderRecovery",
                  ).resetFallbackFailureTime(E),
                  !E.portDetached)
                ) {
                  if (
                    (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                      F ||
                        (F = babelHelpers.taggedTemplateLiteralLoose([
                          "",
                          " stream ",
                          " port detached, closing encoder",
                        ])),
                      b,
                      L,
                    ),
                    E.encoder != null)
                  ) {
                    var x = E.encoder;
                    (Le(E, x),
                      o(
                        "WAWebVoipWebCodecsEncoderRecovery",
                      ).resetEncoderPendingState(E),
                      Ee(x));
                  }
                  ((E.portDetached = !0),
                    dt(E),
                    o(
                      "WAWebVoipWebCodecsEncoderRecovery",
                    ).resetEncoderFailureStreak(E));
                }
                (E.lastPortAvailable &&
                  ((E.reattachFailures = 0), (E.lastReattachFailureTime = 0)),
                  (E.lastPortAvailable = !1));
              }
            }
            var $ = Qe();
            for (var P of ne) {
              var N = P[0],
                B = P[1];
              {
                if (B.portDetached) continue;
                if (Oe(v, N)) {
                  (o(
                    "WAWebVoipWebCodecsEncoderRecovery",
                  ).resetFallbackFailureTime(B),
                    (B.requestKeyframe = !0));
                  continue;
                }
                if (!B.rateControlInitialized || !Xe(B, $)) continue;
                var W = $e(N, B);
                if (W == null || !Fe(B, W)) continue;
                var q = Be(B),
                  U = s.clone(),
                  V = U;
                try {
                  ((V = o(
                    "WAWebVoipWebCodecsEncoderCrop",
                  ).cropFrameToEncoderAspectRatio({
                    cropMode: R,
                    encoderCtx: B,
                    frame: U,
                    targetH: B.currentHeight,
                    targetW: B.currentWidth,
                  })),
                    ke(B, s.timestamp),
                    W.encode(V, { keyFrame: q }));
                } finally {
                  (V !== U && V.close(), U.close());
                }
                (B.frameCounter++,
                  q &&
                    ((B.lastKeyFrameTime = Date.now()),
                    (B.requestKeyframe = !1)),
                  Ie(N, B));
              }
            }
            var H = 150;
            if (
              o("WAWebVoipVideoCaptureOffThread").encodedFrameOrientations
                .size >
              H * 2
            )
              for (
                var G = Array.from(
                    o(
                      "WAWebVoipVideoCaptureOffThread",
                    ).encodedFrameOrientations.keys(),
                  ),
                  z = G.length - H,
                  j = 0;
                j < z;
                j++
              )
                o(
                  "WAWebVoipVideoCaptureOffThread",
                ).encodedFrameOrientations.delete(G[j]);
          } catch (e) {
            o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
              O ||
                (O = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encode error: ",
                  "",
                ])),
              b,
              e,
            );
          } finally {
            s !== r && s.close();
          }
        };
        (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          D ||
            (D = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " starting capture ",
              "x",
              "@",
              "fps presentationOrientationFix=",
              "",
            ])),
          b,
          t.width,
          t.height,
          t.maxFps,
          String(f),
        ),
          o("WAWebVoipVideoCaptureOffThread").updateStopCapture(!1),
          (me = n),
          (pe = l),
          (_e = p),
          (fe = Se(s)),
          o("WAWebVoipWebCodecsEncoderRecovery").startSoftwareCodecFallback(
            c,
            p,
          ),
          mt(),
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.videoCaptureFpsReset(),
          d != null &&
            (o("WAWebVoipVideoCaptureOffThread").updateCurrentWorkerOrientation(
              d,
            ),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              x ||
                (x = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " initial orientation: ",
                  "",
                ])),
              b,
              d,
            )));
        var S =
          he != null
            ? he
            : o(
                "WAWebVoipVideoFrameSourceRectProbe",
              ).probeVideoFrameSourceRectSupport();
        he = S;
        var R = Ce(S);
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          $ ||
            ($ = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " encoder crop mode: ",
              "",
            ])),
          b,
          R,
        );
        var L = 0;
        xe();
        var E = ye(pe);
        ((E.lastKeyFrameTime = Date.now()),
          (E.currentWidth = o("WAWebVoipWebCodecsEncoderCrop").toEven(t.width)),
          (E.currentHeight = o("WAWebVoipWebCodecsEncoderCrop").toEven(
            t.height,
          )),
          (E.currentFps = Math.max(t.maxFps, 1)),
          (E.latencyLastLogTime = Date.now()),
          ne.set(L, E),
          (t.width !== E.currentWidth || t.height !== E.currentHeight) &&
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              P ||
                (P = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " normalized odd dimensions: ",
                  "x",
                  " -> ",
                  "x",
                  "",
                ])),
              b,
              t.width,
              t.height,
              E.currentWidth,
              E.currentHeight,
            ));
        var k = 0,
          I = 0,
          T = 0,
          K = 5,
          Q = new (o("WAWebVoipSelfPreviewSender").WAWebVoipSelfPreviewSender)(
            t.width,
            t.height,
            { videoFrame: h && C && !p, drawImageSourceRectWorks: S },
          );
        try {
          var X = ve(L, E);
          E.encoder = X;
          var Y = o("WAWebVoipWebCodecsEncoderFormat").buildEncoderConfig(E);
          (X.configure(Y),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              N ||
                (N = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encoder configured: codec=",
                  " bitrate=",
                  "",
                ])),
              b,
              Y.codec,
              E.currentBitrate,
            ));
        } catch (e) {
          je({ ctx: E, error: e, logPrefix: b, streamId: L });
        }
        if (C)
          (o("WAWebVoipVideoCaptureOffThread").registerCaptureAndEncodeFn(
            v,
            function () {
              return !o(
                "WAWebVoipWebCodecsEncoderVoipParams",
              ).isLegacyCaptureBackdate(n);
            },
          ),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              B ||
                (B = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " video-element mode: encoder ready, waiting for frames",
                ])),
              b,
            ),
            await (o(
              "WAWebVoipVideoCaptureOffThread",
            ).getInterruptCaptureOnStop()
              ? o("WAWebVoipVideoCaptureOffThread").waitForStopCapture()
              : rt()),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              W ||
                (W = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " video-element mode: stop requested",
                ])),
              b,
            ),
            o("WAWebVoipVideoCaptureOffThread").registerCaptureAndEncodeFn(
              null,
            ),
            await Ze(b));
        else if (e != null)
          try {
            var J,
              Z =
                e.readable ||
                (await new MediaStreamTrackProcessor({ track: e.track })
                  .readable);
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              q ||
                (q = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " got MediaStreamTrackProcessor readable",
                ])),
              b,
            );
            var ee = Z.getReader();
            for (
              o("WAWebVoipVideoCaptureOffThread").registerActiveCapture(
                ee,
                (J = e.track) != null ? J : null,
              ),
                o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                  U ||
                    (U = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " starting capture loop",
                    ])),
                  b,
                );
              !o("WAWebVoipVideoCaptureOffThread").getStopCapture();
            ) {
              var te = await ee.read(),
                re = te.done,
                oe = te.value;
              try {
                if (re || !oe) {
                  o("WAWebVoipVideoCaptureOffThread").updateStopCapture(!0);
                  break;
                }
                await v(oe);
              } finally {
                oe == null || oe.close();
              }
            }
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              V ||
                (V = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " finished capture loop",
                ])),
              b,
            );
          } finally {
            (o("WAWebVoipVideoCaptureOffThread").clearActiveCapture(),
              e.track && e.track.stop(),
              await Ze(b));
          }
        else
          (o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            H ||
              (H = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " captureObject is null in non-videoElement mode",
              ])),
            b,
          ),
            await Ze(b));
      } catch (e) {
        o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
          G ||
            (G = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " capture error: ",
              "",
            ])),
          b,
          e,
        );
      } finally {
        ((me = null),
          (pe = !1),
          (_e = !1),
          (fe = null),
          o("WAWebVoipWebCodecsEncoderRecovery").stopSoftwareCodecFallback(),
          pt());
        try {
          n.exitJsWorkerThread();
        } catch (e) {
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            z ||
              (z = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " exitJsWorkerThread error: ",
                "",
              ])),
            b,
            e,
          );
        }
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          j ||
            (j = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " exit capture worker thread",
            ])),
          b,
        );
      }
    }
    function lt(e, t, n, r, a, i, l) {
      var s = "voip: [webcodec-encode][stream=" + e + "]",
        u = me;
      if (u == null) {
        o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
          K ||
            (K = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " handleEncodedChunk called with no voipWasm",
            ])),
          s,
        );
        return;
      }
      try {
        var c = new Uint8Array(n.byteLength);
        n.copyTo(c);
        var d = n.type === "key",
          m = n.timestamp / 1e3,
          p = self.performance.timeOrigin + self.performance.now() - m;
        d &&
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            Q ||
              (Q = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " encoded keyframe: size=",
                " captureTsMs=",
                " captureToEncodedMs=",
                " ",
                "x",
                "",
              ])),
            s,
            c.byteLength,
            m.toFixed(2),
            p.toFixed(1),
            r,
            a,
          );
        var _ = o("WAWebVoipWebCodecsEncodedFrameWasm").sendEncodedFrameToWasm(
          u,
          t.format,
          c,
          {
            captureTimestampMs: m,
            codedHeight: a,
            codedWidth: r,
            encodeLatencyMs: i,
            isKeyFrame: d,
            orientation: l,
            streamId: e,
          },
        );
        (d && (t.lastKeyFrameTime = Date.now()),
          _ === 1 &&
            (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              X ||
                (X = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " WASM requested keyframe (initial frames dropped)",
                ])),
              s,
            ),
            (t.requestKeyframe = !0)));
      } catch (e) {
        o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
          Y ||
            (Y = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " error handling encoded chunk: ",
              "",
            ])),
          s,
          e,
        );
      }
    }
    function st(e, t, n) {
      var r = be(t.reattachFailures);
      if (
        !(
          ct(t, r) ||
          o(
            "WAWebVoipWebCodecsEncoderRecovery",
          ).isEncoderRecreateHeldByFallback(t)
        )
      ) {
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          J ||
            (J = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " stream ",
              " port reattached, recreating encoder",
            ])),
          n,
          e,
        );
        var a = null;
        t.fallbackRecreateAtMs = null;
        try {
          ((a = ve(e, t)),
            (t.encoder = a),
            a.configure(
              o("WAWebVoipWebCodecsEncoderFormat").buildEncoderConfig(t),
            ),
            o("WAWebVoipWebCodecsEncoderRecovery").resetEncoderPendingState(t),
            gt(e, t, n),
            ht(t));
        } catch (n) {
          ut(e, t, a, n);
        }
      }
    }
    function ut(e, t, n, r) {
      n != null &&
        (Le(t, n) &&
          o("WAWebVoipWebCodecsEncoderRecovery").resetEncoderPendingState(t),
        Ee(n));
      var a = "voip: [webcodec-encode][stream=" + e + "]";
      (Xe(t, Qe()) &&
        o(
          "WAWebVoipWebCodecsEncoderRecovery",
        ).handleFailureWithSoftwareCodecFallback(t, {
          errorName: o("WAWebVoipWebCodecsEncoderRecovery").getErrorName(r),
          failedBeforeOutput: !0,
          logPrefix: a,
          reportsFatalError: !1,
        })) ||
        o("WAWebVoipWebCodecsEncoderRecovery").recordFailureBeforeOutput(
          { ctx: t, error: r, logPrefix: a },
          function () {
            return yt(e, t, r);
          },
        );
    }
    function ct(e, t) {
      return t > 0 && self.performance.now() - e.lastReattachFailureTime < t;
    }
    function dt(e) {
      ((e.portDetachedSinceMs = e.lastPortAvailable
        ? self.performance.now()
        : null),
        (e.portDetachedLastWarnMs = 0));
    }
    function mt() {
      (pt(), (ge = globalThis.setInterval(_t, se)));
    }
    function pt() {
      ge != null && (globalThis.clearInterval(ge), (ge = null));
    }
    function _t() {
      for (var e of ne) {
        var t = e[0],
          n = e[1];
        n.portDetached && ft(t, n);
      }
    }
    function ft(e, t) {
      var n = t.portDetachedSinceMs;
      if (n != null) {
        var r = self.performance.now(),
          a = r - n;
        a < le ||
          r - t.portDetachedLastWarnMs < le ||
          ((t.portDetachedLastWarnMs = r),
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            Z ||
              (Z = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode][stream=",
                "] encoder detached for ",
                "s, encoding stalled",
              ])),
            e,
            Math.round(a / 1e3),
          ));
      }
    }
    function gt(e, t, n) {
      var r = t.portDetachedSinceMs;
      r != null &&
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          ee ||
            (ee = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " stream ",
              " encoder recovered after ",
              "s detached",
            ])),
          n,
          e,
          Math.round((self.performance.now() - r) / 1e3),
        );
    }
    function ht(e) {
      ((e.requestKeyframe = !0),
        (e.portDetached = !1),
        (e.portDetachedSinceMs = null),
        (e.portDetachedLastWarnMs = 0),
        (e.reattachFailures = 0),
        (e.lastReattachFailureTime = 0));
    }
    function yt(e, t, n) {
      (t.reattachFailures++,
        (t.lastReattachFailureTime = self.performance.now()),
        t.outputWatchdogEnabled &&
          t.reattachFailures >=
            o("WAWebVoipWebCodecsEncoderRecovery")
              .WEBCODECS_ENCODER_SOFTWARE_FALLBACK_THRESHOLD &&
          (t.preferSoftwareEncoder = !0));
      var r = "voip: [webcodec-encode][stream=" + e + "]";
      o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
        te ||
          (te = babelHelpers.taggedTemplateLiteralLoose([
            "",
            " reattach failed (attempt ",
            ", nextBackend=",
            "), will retry in ",
            "ms: ",
            "",
          ])),
        r,
        t.reattachFailures,
        t.preferSoftwareEncoder ? "software" : "hardware",
        be(t.reattachFailures),
        n,
      );
    }
    ((l.encoderCodecFromStack = We),
      (l.updateWebCodecsEncoderParams = qe),
      (l.startVideoCaptureWithWebCodecsEncoderInWorker = it));
  },
  98,
);
