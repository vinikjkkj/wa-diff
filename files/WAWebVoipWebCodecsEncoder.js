__d(
  "WAWebVoipWebCodecsEncoder",
  [
    "WAWebNoop",
    "WAWebVoipPresentationFrameNormalizer",
    "WAWebVoipSelfPreviewSender",
    "WAWebVoipVideoCaptureOffThread",
    "WAWebVoipVideoFrameSourceRectProbe",
    "WAWebVoipWebCodecsEncoderCrop",
    "WAWebVoipWebCodecsEncoderState",
    "WAWebVoipWebCodecsEncoderVoipParams",
    "WAWebVoipWebCodecsEncoderWatchdog",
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
      ie = 3,
      le = 1e3,
      se = 4e3,
      ue = 2,
      ce = 1e3,
      de = 2e3,
      me = 3,
      pe = 30,
      _e = 2,
      fe = null,
      ge = !1,
      he = !1,
      ye = null;
    function Ce(e) {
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
      };
    }
    function be(e) {
      return babelHelpers.extends(
        {
          codec: o("WAWebVoipWebCodecsEncoderState").getH264CodecString(
            e.currentWidth,
            e.currentHeight,
            e.currentFps,
          ),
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
        { bitrateMode: e.bitrateMode, avc: { format: "annexb" } },
      );
    }
    function ve(e) {
      return e
        ? o("WAWebVoipWebCodecsEncoderState").isFirefoxUserAgent()
          ? "singleDraw"
          : "visibleRect"
        : "twoStepDraw";
    }
    function Se() {
      ye = null;
    }
    function Re(e) {
      return e <= 0 ? 0 : Math.min(le * Math.pow(2, e - 1), se);
    }
    function Le(t, n) {
      var r = "voip: [webcodec-encode][stream=" + t + "]",
        a = !1,
        i = new VideoEncoder({
          output: function (s, u) {
            var l, c, d, m, p;
            if (n.encoder === i) {
              ((a = !0), Pe(n));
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
                  (l =
                    u == null || (c = u.decoderConfig) == null
                      ? void 0
                      : c.codedWidth) != null
                    ? l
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
              ut(t, n, s, y, C, f, b);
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
            if (!xe(n, i)) {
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
            var t = a
              ? Ae(n)
              : Ee({ ctx: n, error: e, logPrefix: r }, function () {
                  return Ae(n);
                });
            t <= ie
              ? o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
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
                  ie,
                  e.message,
                )
              : t === ie + 1 &&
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
          }),
        });
      return i;
    }
    function Ee(e, t) {
      var n = e.ctx,
        r = e.error,
        o = e.logPrefix,
        a = n.preferSoftwareEncoder,
        i = n.bitrateMode === "constant",
        l = t();
      return (
        Ie({
          ctx: n,
          errorName: ke(r),
          logPrefix: o,
          retryChangesEncoder:
            n.preferSoftwareEncoder !== a ||
            (n.bitrateMode === "constant") !== i,
        }),
        l
      );
    }
    function ke(e) {
      return e instanceof DOMException || e instanceof Error ? e.name : null;
    }
    function Ie(e) {
      var t = e.ctx,
        n = e.errorName,
        r = e.logPrefix,
        a = e.retryChangesEncoder;
      o("WAWebVoipWebCodecsEncoderState").isFirefoxUserAgent() ||
        (t.realtimeLatency
          ? !a &&
            Te(n) &&
            ((t.realtimeLatency = !1),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encoder failed before any output with latencyMode realtime, retrying without it",
                ])),
              r,
            ),
            De("dropped"))
          : ((t.realtimeLatency = !0),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encoder also failed before any output without latencyMode realtime, restoring it",
                ])),
              r,
            ),
            De("restored")));
    }
    function Te(e) {
      return e === "EncodingError" || e === "NotSupportedError";
    }
    function De(e) {
      self.WhatsAppVoipWasmWorkerCompatibleCallbacks.webCodecsEncoderRealtimeLatencyChanged(
        { change: e },
      );
    }
    function xe(e, t) {
      return e.encoder !== t
        ? !1
        : ((e.encoder = null), e.encodeStartTimes.clear(), !0);
    }
    function $e(e, t) {
      try {
        e.state !== "closed" && e.close();
      } catch (e) {
        t == null || t(e);
      }
    }
    function Pe(e) {
      if (
        (e.outputWatchdog.recordOutput(), e.consecutiveEncoderFailures !== 0)
      ) {
        var t = self.performance.now();
        if (
          (e.successfulOutputsSinceFailure++,
          e.successfulOutputsSinceFailure === 1 &&
            (e.recoveryOutputWindowStartTimeMs = t),
          !e.outputWatchdogEnabled)
        ) {
          Me(e);
          return;
        }
        var n = e.successfulOutputsSinceFailure >= Ne(e.currentFps),
          r =
            e.successfulOutputsSinceFailure >= me &&
            t - e.recoveryOutputWindowStartTimeMs >= de;
        (!n && !r) || Me(e);
      }
    }
    function Ne(e) {
      return Math.max(me, Math.min(pe, Math.ceil(Math.max(e, 1) * (de / 1e3))));
    }
    function Me(e) {
      ((e.consecutiveEncoderFailures = 0),
        (e.successfulOutputsSinceFailure = 0),
        (e.recoveryOutputWindowStartTimeMs = 0),
        (e.lastEncoderFailureTimeMs = 0));
    }
    function we(e) {
      (e.outputWatchdog.reset(),
        e.encodeStartTimes.clear(),
        (e.successfulOutputsSinceFailure = 0),
        (e.recoveryOutputWindowStartTimeMs = 0));
    }
    function Ae(e, t) {
      return (
        t === void 0 && (t = !0),
        we(e),
        e.consecutiveEncoderFailures++,
        (e.lastEncoderFailureTimeMs = self.performance.now()),
        e.bitrateMode === "constant" &&
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] encoder failed in constant bitrate mode, falling back to variable",
              ])),
          ),
        (e.bitrateMode = "variable"),
        t &&
          e.consecutiveEncoderFailures >= _e &&
          (e.preferSoftwareEncoder = !0),
        (e.requestKeyframe = !0),
        e.consecutiveEncoderFailures
      );
    }
    function Fe(e, t) {
      if (
        (e.encodeStartTimes.set(t, Date.now()),
        !(e.encodeStartTimes.size <= oe))
      ) {
        var n = e.encodeStartTimes.keys().next().value;
        n != null && e.encodeStartTimes.delete(n);
      }
    }
    function Oe(e, t) {
      if (t.outputWatchdogEnabled) {
        var n = t.outputWatchdog.recordFrameSubmitted(
          t.currentFps,
          self.performance.now(),
        );
        n != null && Be(e, t, n);
      }
    }
    function Be(e, t, n) {
      var r = t.encoder;
      if (r != null) {
        var a = "voip: [webcodec-encode][stream=" + e + "]";
        xe(t, r);
        var i = Ae(t);
        ($e(r),
          i <= ie
            ? o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " encoder output stalled after ",
                    " frames, will attempt recovery (",
                    "/",
                    ")",
                  ])),
                a,
                n,
                i,
                ie,
              )
            : i === ie + 1 &&
              o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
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
    function We(e) {
      var t = ne.get(e);
      if ((t == null ? void 0 : t.encoder) != null) {
        var n = t.encoder;
        (xe(t, n), we(t), $e(n));
      }
      ne.delete(e);
    }
    function qe() {
      for (var e of Array.from(ne.keys())) We(e);
      (o("WAWebVoipWebCodecsEncoderCrop").resetEncoderCropState(),
        o(
          "WAWebVoipPresentationFrameNormalizer",
        ).resetPresentationFrameNormalizer(),
        (ze = null));
    }
    function Ue(e, t) {
      var n = t.encoder;
      if (n != null) {
        if (n.state === "configured") return n;
        var r = n.state;
        (xe(t, n), $e(n));
        var a = r === "closed",
          i = Ae(t, a);
        return (
          i <= ie
            ? o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [webcodec-encode][stream=",
                    "] encoder is ",
                    ", will attempt recovery (",
                    "/",
                    ")",
                  ])),
                e,
                r,
                i,
                ie,
              )
            : i === ie + 1 &&
              o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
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
      return Ve(t) ? He(e, t) : null;
    }
    function Ve(e) {
      return (
        e.consecutiveEncoderFailures > 0 &&
        e.consecutiveEncoderFailures <= ie &&
        self.performance.now() - e.lastEncoderFailureTimeMs >= le
      );
    }
    function He(e, t) {
      var n = "voip: [webcodec-encode][stream=" + e + "]";
      o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
        y ||
          (y = babelHelpers.taggedTemplateLiteralLoose([
            "",
            " recreating encoder after failure (attempt ",
            "/",
            ", backend=",
            ")",
          ])),
        n,
        t.consecutiveEncoderFailures,
        ie,
        t.preferSoftwareEncoder ? "software" : "hardware",
      );
      var r = null;
      try {
        return (
          (r = Le(e, t)),
          (t.encoder = r),
          r.configure(be(t)),
          we(t),
          (t.requestKeyframe = !0),
          r
        );
      } catch (e) {
        return (r != null && (xe(t, r), $e(r)), Ge(t, n, e), null);
      }
    }
    function Ge(e, t, n) {
      var r = Ee({ ctx: e, error: n, logPrefix: t }, function () {
        return Ae(e);
      });
      r <= ie
        ? o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " encoder recovery failed (",
                "/",
                "): ",
                "",
              ])),
            t,
            r,
            ie,
            n,
          )
        : r === ie + 1 &&
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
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
    var ze = null;
    function je(e, t, n) {
      var r = o(
          "WAWebVoipPresentationFrameNormalizer",
        ).getPresentationFrameTransformDiagnostics(e, t, n),
        a = r.message,
        i = r.signature;
      i !== ze &&
        ((ze = i),
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          v || (v = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
          a,
        ));
    }
    function Ke(e, t) {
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
    function Qe(e, t) {
      return Math.floor(e / Math.pow(2, t)) % 2 === 1;
    }
    function Xe(e) {
      var t = Date.now(),
        n = t - e.lastKeyFrameTime;
      return (
        e.requestKeyframe || n > e.keyframeIntervalMs || e.frameCounter === 0
      );
    }
    function Ye(e) {
      var t = e.streamId,
        n = "voip: [webcodec-encode][stream=" + t + "]",
        r = ne.get(t);
      (r == null && (r = Ze({ logPrefix: n, params: e, streamId: t })),
        (r.isScreenShare = e.isScreenShare));
      var a = r.bitrateMode;
      if (!r.rateControlInitialized) {
        r.rateControlInitialized = !0;
        var i = e.isScreenShare || he;
        ((r.bitrateMode = o(
          "WAWebVoipWebCodecsEncoderVoipParams",
        ).getEncoderBitrateMode(fe, i, r.consecutiveEncoderFailures > 0)),
          (r.refreshBitrateOnResize = o(
            "WAWebVoipWebCodecsEncoderVoipParams",
          ).shouldRefreshBitrateOnResize(fe)),
          (r.keyframeIntervalMs = o(
            "WAWebVoipWebCodecsEncoderVoipParams",
          ).getKeyframeIntervalMs(fe, i)),
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            S ||
              (S = babelHelpers.taggedTemplateLiteralLoose([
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
      if (
        ((r.currentBitrate = e.targetBitrateBps),
        (r.currentWidth = l),
        (r.currentHeight = s),
        (r.currentFps = u),
        d && r.encoder != null && r.encoder.state === "configured")
      ) {
        var g = r.encoder;
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          R ||
            (R = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " reconfiguring: ",
              "x",
              " bitrate=",
              " fps=",
              "",
            ])),
          n,
          l,
          s,
          e.targetBitrateBps,
          u,
        );
        try {
          Je({
            change: {
              resized: c && r.bitrateMode === a,
              prevCodec: o("WAWebVoipWebCodecsEncoderState").getH264CodecString(
                p,
                _,
                f,
              ),
            },
            ctx: r,
            encoder: g,
            logPrefix: n,
          });
        } catch (e) {
          ((r.currentBitrate = m),
            (r.currentWidth = p),
            (r.currentHeight = _),
            (r.currentFps = f),
            (r.bitrateMode = a),
            o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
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
    function Je(e) {
      var t = e.change,
        n = e.ctx,
        r = e.encoder,
        a = e.logPrefix,
        i = be(n);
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
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " re-applied bitrate after resize",
                ])),
              a,
            ));
        } catch (e) {
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " bitrate refresh failed: ",
                "",
              ])),
            a,
            e,
          );
        }
    }
    function Ze(e) {
      var t = e.logPrefix,
        n = e.params,
        r = e.streamId,
        a = Ce(ge);
      if ((ne.set(r, a), fe == null || r <= 0)) return a;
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
          (a.encoder = Le(r, a)),
          a.encoder.configure(be(a)),
          o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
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
        return (a.encoder != null && it(t, r, a, a.encoder), et(a, t, e), a);
      }
    }
    function et(e, t, n) {
      var r = Ee({ ctx: e, error: n, logPrefix: t }, function () {
        return Ae(e);
      });
      o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
        T ||
          (T = babelHelpers.taggedTemplateLiteralLoose([
            "",
            " initial encoder configuration failed, will attempt recovery (",
            "/",
            "): ",
            "",
          ])),
        t,
        r,
        ie,
        n,
      );
    }
    async function tt(e) {
      await nt(e, ue);
      for (var t of rt()) {
        var n = t.ctx,
          r = t.encoder,
          o = t.streamId;
        it(e, o, n, r);
      }
      ne.clear();
    }
    async function nt(e, t) {
      if (!(t <= 0)) {
        var n = rt();
        n.length !== 0 &&
          (await Promise.all(
            n.map(function (t) {
              var n = t.ctx,
                r = t.encoder,
                o = t.streamId;
              return ot(e, o, n, r);
            }),
          ),
          await nt(e, t - 1));
      }
    }
    function rt() {
      var e = [];
      for (var t of ne) {
        var n = t[0],
          r = t[1];
        r.encoder != null &&
          e.push({ streamId: n, ctx: r, encoder: r.encoder });
      }
      return e;
    }
    async function ot(e, t, n, r) {
      if (r.state === "configured")
        try {
          await lt(r);
        } catch (n) {
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            D ||
              (D = babelHelpers.taggedTemplateLiteralLoose([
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
      it(e, t, n, r);
    }
    function at() {
      return new Promise(function (e) {
        var t = function () {
          o("WAWebVoipVideoCaptureOffThread").getStopCapture()
            ? e()
            : globalThis.setTimeout(t, 200);
        };
        t();
      });
    }
    function it(e, t, n, r) {
      (xe(n, r),
        $e(r, function (n) {
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            x ||
              (x = babelHelpers.taggedTemplateLiteralLoose([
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
    async function lt(e) {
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
    async function st(e, t, n, r) {
      r === void 0 && (r = {});
      var a = r,
        i = a.enableOutputWatchdog,
        l = i === void 0 ? !1 : i,
        s = a.initialOrientationValue,
        u = a.isScreenShare,
        c = u === void 0 ? !1 : u,
        d = a.normalizeVideoElementPresentationFrames,
        m = d === void 0 ? !1 : d,
        p = a.selfPreviewVideoFrame,
        _ = p === void 0 ? !1 : p,
        f = a.videoElementCapture,
        g = f === void 0 ? !1 : f,
        h = "voip: [webcodec-encode]";
      try {
        var y = async function (r, a) {
          var e = m ? a : void 0,
            i = o("WAWebVoipVideoCaptureOffThread").getFrameOrientation(r, e),
            l = o(
              "WAWebVoipPresentationFrameNormalizer",
            ).preparePresentationFrame({
              frame: r,
              frameMetadata: e,
              isScreenShare: c,
              normalizationEnabled: m,
              requestedHeight: t.height,
              requestedWidth: t.width,
            }),
            s = l.frame;
          try {
            (e != null && je(r, e, l),
              self.WhatsAppVoipWasmWorkerCompatibleCallbacks.videoCaptureFrameTick());
            var u = s.displayWidth,
              d = s.displayHeight;
            if (
              (!c &&
                (u !== R || d !== L) &&
                (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                  A ||
                    (A = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " camera capture size changed: ",
                      "x",
                      " -> ",
                      "x",
                      "",
                    ])),
                  h,
                  R,
                  L,
                  u,
                  d,
                ),
                n.setVideoPreviewSize(u, d),
                (R = u),
                (L = d)),
              c &&
                (u !== R || d !== L) &&
                ((R = u),
                (L = d),
                o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                  F ||
                    (F = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " screen share capture size changed: ",
                      "x",
                      "",
                    ])),
                  h,
                  u,
                  d,
                ),
                n.setScreenShareCaptureSize(u, d)),
              E < k)
            ) {
              var p, _, f, g, y;
              (E++,
                o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                  O ||
                    (O = babelHelpers.taggedTemplateLiteralLoose([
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
                  h,
                  E,
                  (p = s.format) != null ? p : "null",
                  s.codedWidth,
                  s.codedHeight,
                  s.displayWidth,
                  s.displayHeight,
                  (_ = (f = s.colorSpace) == null ? void 0 : f.primaries) !=
                    null
                    ? _
                    : "unknown",
                  (g = (y = s.colorSpace) == null ? void 0 : y.transfer) != null
                    ? g
                    : "unknown",
                ));
            }
            var C = {
              frame: s,
              isScreenShare: c,
              logDiagnostics: E < k,
              logPrefix: h,
              orientation: i,
            };
            (I.trySendVideoFrame(r, C) || (await I.sendBytes(C)),
              o("WAWebVoipVideoCaptureOffThread").encodedFrameOrientations.set(
                s.timestamp,
                i,
              ));
            var v = n.getEncodedVideoPortMask(),
              S = n.getEncodedVideoPausedStreamMask();
            for (var T of ne) {
              var D = T[0],
                x = T[1],
                $ = Qe(v, D);
              if ($)
                x.portDetached
                  ? ((x.lastPortAvailable = !0), ct(D, x, h))
                  : (x.lastPortAvailable = !0);
              else {
                if (!x.portDetached) {
                  if (
                    (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                      B ||
                        (B = babelHelpers.taggedTemplateLiteralLoose([
                          "",
                          " stream ",
                          " port detached, closing encoder",
                        ])),
                      h,
                      D,
                    ),
                    x.encoder != null)
                  ) {
                    var P = x.encoder;
                    (xe(x, P), we(x), $e(P));
                  }
                  ((x.portDetached = !0), Me(x));
                }
                (x.lastPortAvailable &&
                  ((x.reattachFailures = 0), (x.lastReattachFailureTime = 0)),
                  (x.lastPortAvailable = !1));
              }
            }
            var N = !1;
            for (var M of ne.values())
              if (M.isScreenShare) {
                N = !0;
                break;
              }
            for (var w of ne) {
              var q = w[0],
                U = w[1];
              {
                if (U.portDetached) continue;
                if (Qe(S, q)) {
                  U.requestKeyframe = !0;
                  continue;
                }
                if (!U.rateControlInitialized) continue;
                var V = c ? !N || U.isScreenShare : !U.isScreenShare;
                if (!V) continue;
                var H = Ue(q, U);
                if (H == null || !Ke(U, H)) continue;
                var G = Xe(U),
                  z = s.clone(),
                  j = z;
                try {
                  ((j = o(
                    "WAWebVoipWebCodecsEncoderCrop",
                  ).cropFrameToEncoderAspectRatio({
                    cropMode: b,
                    encoderCtx: U,
                    frame: z,
                    targetH: U.currentHeight,
                    targetW: U.currentWidth,
                  })),
                    Fe(U, s.timestamp),
                    H.encode(j, { keyFrame: G }));
                } finally {
                  (j !== z && j.close(), z.close());
                }
                (U.frameCounter++,
                  G &&
                    ((U.lastKeyFrameTime = Date.now()),
                    (U.requestKeyframe = !1)),
                  Oe(q, U));
              }
            }
            var K = 150;
            if (
              o("WAWebVoipVideoCaptureOffThread").encodedFrameOrientations
                .size >
              K * 2
            )
              for (
                var Q = Array.from(
                    o(
                      "WAWebVoipVideoCaptureOffThread",
                    ).encodedFrameOrientations.keys(),
                  ),
                  X = Q.length - K,
                  Y = 0;
                Y < X;
                Y++
              )
                o(
                  "WAWebVoipVideoCaptureOffThread",
                ).encodedFrameOrientations.delete(Q[Y]);
          } catch (e) {
            o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
              W ||
                (W = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encode error: ",
                  "",
                ])),
              h,
              e,
            );
          } finally {
            s !== r && s.close();
          }
        };
        (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          $ ||
            ($ = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " starting capture ",
              "x",
              "@",
              "fps presentationOrientationFix=",
              "",
            ])),
          h,
          t.width,
          t.height,
          t.maxFps,
          String(m),
        ),
          o("WAWebVoipVideoCaptureOffThread").updateStopCapture(!1),
          (fe = n),
          (ge = l),
          (he = c),
          self.WhatsAppVoipWasmWorkerCompatibleCallbacks.videoCaptureFpsReset(),
          s != null &&
            (o("WAWebVoipVideoCaptureOffThread").updateCurrentWorkerOrientation(
              s,
            ),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              P ||
                (P = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " initial orientation: ",
                  "",
                ])),
              h,
              s,
            )));
        var C =
          ye != null
            ? ye
            : o(
                "WAWebVoipVideoFrameSourceRectProbe",
              ).probeVideoFrameSourceRectSupport();
        ye = C;
        var b = ve(C);
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          N ||
            (N = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " encoder crop mode: ",
              "",
            ])),
          h,
          b,
        );
        var v = 0;
        qe();
        var S = Ce(ge);
        ((S.lastKeyFrameTime = Date.now()),
          (S.currentWidth = o("WAWebVoipWebCodecsEncoderCrop").toEven(t.width)),
          (S.currentHeight = o("WAWebVoipWebCodecsEncoderCrop").toEven(
            t.height,
          )),
          (S.currentFps = Math.max(t.maxFps, 1)),
          (S.latencyLastLogTime = Date.now()),
          ne.set(v, S),
          (t.width !== S.currentWidth || t.height !== S.currentHeight) &&
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              M ||
                (M = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " normalized odd dimensions: ",
                  "x",
                  " -> ",
                  "x",
                  "",
                ])),
              h,
              t.width,
              t.height,
              S.currentWidth,
              S.currentHeight,
            ));
        var R = 0,
          L = 0,
          E = 0,
          k = 5,
          I = new (o("WAWebVoipSelfPreviewSender").WAWebVoipSelfPreviewSender)(
            t.width,
            t.height,
            { videoFrame: _ && g && !c, drawImageSourceRectWorks: C },
          );
        try {
          var T = Le(v, S);
          S.encoder = T;
          var D = be(S);
          (T.configure(D),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              w ||
                (w = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " encoder configured: codec=",
                  " bitrate=",
                  "",
                ])),
              h,
              D.codec,
              S.currentBitrate,
            ));
        } catch (e) {
          throw (We(v), e);
        }
        if (g)
          (o("WAWebVoipVideoCaptureOffThread").registerCaptureAndEncodeFn(
            y,
            function () {
              return !o(
                "WAWebVoipWebCodecsEncoderVoipParams",
              ).isLegacyCaptureBackdate(n);
            },
          ),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              q ||
                (q = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " video-element mode: encoder ready, waiting for frames",
                ])),
              h,
            ),
            await (o(
              "WAWebVoipVideoCaptureOffThread",
            ).getInterruptCaptureOnStop()
              ? o("WAWebVoipVideoCaptureOffThread").waitForStopCapture()
              : at()),
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              U ||
                (U = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " video-element mode: stop requested",
                ])),
              h,
            ),
            o("WAWebVoipVideoCaptureOffThread").registerCaptureAndEncodeFn(
              null,
            ),
            await tt(h));
        else if (e != null)
          try {
            var x,
              X =
                e.readable ||
                (await new MediaStreamTrackProcessor({ track: e.track })
                  .readable);
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              V ||
                (V = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " got MediaStreamTrackProcessor readable",
                ])),
              h,
            );
            var Y = X.getReader();
            for (
              o("WAWebVoipVideoCaptureOffThread").registerActiveCapture(
                Y,
                (x = e.track) != null ? x : null,
              ),
                o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
                  H ||
                    (H = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " starting capture loop",
                    ])),
                  h,
                );
              !o("WAWebVoipVideoCaptureOffThread").getStopCapture();
            ) {
              var J = await Y.read(),
                Z = J.done,
                ee = J.value;
              try {
                if (Z || !ee) {
                  o("WAWebVoipVideoCaptureOffThread").updateStopCapture(!0);
                  break;
                }
                await y(ee);
              } finally {
                ee == null || ee.close();
              }
            }
            o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              G ||
                (G = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " finished capture loop",
                ])),
              h,
            );
          } finally {
            (o("WAWebVoipVideoCaptureOffThread").clearActiveCapture(),
              e.track && e.track.stop(),
              await tt(h));
          }
        else
          (o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            z ||
              (z = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " captureObject is null in non-videoElement mode",
              ])),
            h,
          ),
            await tt(h));
      } catch (e) {
        o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
          j ||
            (j = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " capture error: ",
              "",
            ])),
          h,
          e,
        );
      } finally {
        ((fe = null), (ge = !1), (he = !1));
        try {
          n.exitJsWorkerThread();
        } catch (e) {
          o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
            K ||
              (K = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " exitJsWorkerThread error: ",
                "",
              ])),
            h,
            e,
          );
        }
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          Q ||
            (Q = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " exit capture worker thread",
            ])),
          h,
        );
      }
    }
    function ut(e, t, n, r, a, i, l) {
      var s = "voip: [webcodec-encode][stream=" + e + "]",
        u = fe;
      if (u == null) {
        o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
          X ||
            (X = babelHelpers.taggedTemplateLiteralLoose([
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
            Y ||
              (Y = babelHelpers.taggedTemplateLiteralLoose([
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
        var _ = u._malloc(c.byteLength),
          f = 0;
        try {
          (u.GROWABLE_HEAP_U8().set(c, _),
            (f = u.onEncodedVideoDataFromJsForStream(
              e,
              _,
              c.byteLength,
              r,
              a,
              m,
              d,
              i,
              l,
            )));
        } finally {
          u._free(_);
        }
        (d && (t.lastKeyFrameTime = Date.now()),
          f === 1 &&
            (o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
              J ||
                (J = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " WASM requested keyframe (initial frames dropped)",
                ])),
              s,
            ),
            (t.requestKeyframe = !0)));
      } catch (e) {
        o("WAWebVoipVideoCaptureOffThread").WORKER_ERROR(
          Z ||
            (Z = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " error handling encoded chunk: ",
              "",
            ])),
          s,
          e,
        );
      }
    }
    function ct(e, t, n) {
      var r = Re(t.reattachFailures);
      if (!dt(t, r)) {
        o("WAWebVoipVideoCaptureOffThread").WORKER_LOG(
          ee ||
            (ee = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " stream ",
              " port reattached, recreating encoder",
            ])),
          n,
          e,
        );
        var a = null;
        try {
          ((a = Le(e, t)), (t.encoder = a), a.configure(be(t)), we(t), mt(t));
        } catch (n) {
          (a != null && (xe(t, a) && we(t), $e(a)),
            Ee(
              {
                ctx: t,
                error: n,
                logPrefix: "voip: [webcodec-encode][stream=" + e + "]",
              },
              function () {
                return pt(e, t, n);
              },
            ));
        }
      }
    }
    function dt(e, t) {
      return t > 0 && self.performance.now() - e.lastReattachFailureTime < t;
    }
    function mt(e) {
      ((e.requestKeyframe = !0),
        (e.portDetached = !1),
        (e.reattachFailures = 0),
        (e.lastReattachFailureTime = 0));
    }
    function pt(e, t, n) {
      (t.reattachFailures++,
        (t.lastReattachFailureTime = self.performance.now()),
        t.outputWatchdogEnabled &&
          t.reattachFailures >= _e &&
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
        Re(t.reattachFailures),
        n,
      );
    }
    ((l.resetEncoderCropProbeForTests = Se),
      (l.updateWebCodecsEncoderParams = Ye),
      (l.startVideoCaptureWithWebCodecsEncoderInWorker = st));
  },
  98,
);
