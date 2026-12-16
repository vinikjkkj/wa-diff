__d(
  "WAWebVoipVideoRendererRegistry",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebAudioDeviceEvents",
    "WAWebBackendApi",
    "WAWebVoipAVSyncController",
    "WAWebVoipAudioCaptureAndPlayback",
    "WAWebVoipAudioPlaybackState",
    "WAWebVoipGatingUtils",
    "WAWebVoipMediaEnums",
    "WAWebVoipPerfMeasurement",
    "WAWebVoipSelfPreviewVideoFrameSupport",
    "WAWebVoipSelfVideoFrameSignal",
    "WAWebVoipStackInterface",
    "WAWebVoipVideoDecodeOrderTracker",
    "WAWebVoipVideoI420ToNv12",
    "WAWebVoipVideoOffThreadRendererStub",
    "WAWebVoipVideoRasterRenderer",
    "WAWebVoipVideoRenderSource",
    "WAWebVoipVideoRendererInterface",
    "WAWebVoipVideoWebCodecsRenderer",
    "WAWebVoipVideoWebGLRenderer",
    "WAWebVoipVideoWebGPURenderer",
    "WAWebVoipWindowMetrics",
    "cr:27644",
    "err",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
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
      K = 30,
      Q = 5e3,
      X = 500;
    function Y() {
      return r("JSResourceForInteraction")(
        "WAWebVoipVideoRendererDecoderFallback",
      )
        .__setRef("WAWebVoipVideoRendererRegistry")
        .load();
    }
    function J(e) {
      var t,
        n,
        r =
          (t = (n = e.wid) == null ? void 0 : n.toLogString()) != null
            ? t
            : "self";
      return e.isScreenShare() ? r + " (screen share)" : r;
    }
    function Z(e) {
      var t = Number.parseFloat(e);
      return Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : 0;
    }
    function ee() {
      try {
        return r("justknobx")._("6845");
      } catch (t) {
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: VideoRendererRegistry: self-preview VideoFrame JK unavailable, using fallback=true: ",
                "",
              ])),
            String(t),
          ),
          !0
        );
      }
    }
    var te = (function () {
        function e() {
          ((this.$17 = new Map()),
            (this.$41 = new Map()),
            (this.$12 = new Map()),
            (this.$10 = new Map()),
            (this.$11 = new WeakSet()),
            (this.$39 = new Map()),
            (this.$1 = !1),
            (this.$2 = null),
            (this.$4 = null),
            (this.$54 = { brightness: 0, sharpening: 0 }),
            (this.$56 = !1),
            (this.$57 = 0),
            (this.$34 = new Map()),
            (this.$35 = new Set()),
            (this.$37 = new Map()),
            (this.$32 = new Map()),
            (this.$36 = new Map()),
            (this.$13 = new Set()),
            (this.$38 = new Set()),
            (this.$15 = new (o(
              "WAWebVoipAVSyncController",
            ).WAWebVoipAVSyncController)()),
            (this.$26 = !1),
            (this.$59 = null),
            (this.$7 = []),
            (this.$19 = new Map()),
            (this.$22 = new Map()),
            (this.$44 = new Map()),
            (this.$43 = new Set()),
            (this.$42 = new Set()),
            (this.$60 = 0),
            (this.$20 = new (o(
              "WAWebVoipVideoDecodeOrderTracker",
            ).WAWebVoipVideoDecodeOrderTracker)()),
            (this.$49 = 0));
        }
        var t = e.prototype;
        return (
          (t.init = async function (t) {
            var e = this,
              n = t === void 0 ? {} : t,
              r = n.cachedWebCodecsDecoder,
              a = n.softwareDecoderFallback,
              i = a === void 0 ? !1 : a;
            this.$1 = i;
            try {
              this.$2 = await this.$3(r);
            } catch (e) {
              (o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] detection failed, fallback RASTER: ",
                    "",
                  ])),
                e,
              ),
                (this.$2 = o(
                  "WAWebVoipVideoRendererInterface",
                ).WAWebVoipVideoRendererType.RASTER));
            }
            if (
              ((this.$4 = this.$5(this.$2)),
              o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] init type=",
                    " mode=",
                    "",
                  ])),
                this.$2,
                this.$4,
              ),
              this.$2 != null &&
                o("WAWebVoipWindowMetrics").setRendererType(this.$2, this.$4),
              this.$4 ===
                o("WAWebVoipVideoRendererInterface")
                  .WAWebVoipVideoRendererThreadingMode.MAIN_THREAD &&
                o("WAWebVoipVideoWebCodecsRenderer").setFatalErrorCallback(
                  function () {
                    return e.onDecoderFatalError();
                  },
                ),
              this.$6(),
              this.$7.length > 0)
            ) {
              o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] flushing ",
                    " pending",
                  ])),
                this.$7.length,
              );
              for (var l of this.$7) {
                var d = l.canvas,
                  m = l.portalMode;
                this.$8(d, m);
              }
              this.$7 = [];
            }
            o(
              "WAWebVoipSelfPreviewVideoFrameSupport",
            ).updateSelfPreviewVideoFrameSupport(this.$9());
          }),
          (t.$9 = function () {
            var e = this.$4;
            return (
              e != null &&
              e !==
                o("WAWebVoipVideoRendererInterface")
                  .WAWebVoipVideoRendererThreadingMode.MAIN_THREAD &&
              (this.$2 ===
                o("WAWebVoipVideoRendererInterface").WAWebVoipVideoRendererType
                  .WEBCODECS_H264 ||
                this.$2 ===
                  o("WAWebVoipVideoRendererInterface")
                    .WAWebVoipVideoRendererType.VIDEOFRAME) &&
              ee()
            );
          }),
          (t.getRendererType = function () {
            var e = this.$2;
            if (e == null)
              throw r("err")("init() must be called before getRendererType");
            return e;
          }),
          (t.registerVideoCanvas = function (t, n) {
            if (this.$2 == null || this.$4 == null) {
              (o("WALogger").WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] init() pending, queuing canvas",
                  ])),
              ),
                this.$7.push({ canvas: t, portalMode: n }));
              return;
            }
            this.$8(t, n);
          }),
          (t.assignSourceToCanvas = function (t) {
            var e = t.canvas,
              n = t.mirror,
              r = t.source,
              a = this.$10.get(e);
            (a != null &&
              a !== r &&
              (o("WALogger").WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] reassign ",
                    " from ",
                    "",
                  ])),
                r.key,
                a.key,
              ),
              this.unassignSourceFromCanvas(a, e)),
              a !== r && this.$11.delete(e));
            var i = this.$12.get(r),
              l = i == null || i.size === 0;
            (l && this.$13.delete(r) && this.$14(r),
              i ? i.set(e, n) : this.$12.set(r, new Map([[e, n]])),
              this.$10.set(e, r),
              this.$15.removeParticipant(r),
              this.$16(r, "assign_canvas"));
          }),
          (t.unassignSourceFromCanvas = function (t, n) {
            var e = this.$12.get(t);
            if (!(e == null || !e.has(n))) {
              (e.delete(n), this.$10.delete(n), this.$11.delete(n));
              var r = this.$17.get(n);
              (r == null || r.reset(), e.size === 0 && this.$18(t));
            }
          }),
          (t.unassignCanvas = function (t) {
            var e = this.$10.get(t);
            e != null
              ? this.unassignSourceFromCanvas(e, t)
              : o("WALogger").WARN(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: VideoRendererRegistry: Canvas not found in registry",
                    ])),
                );
          }),
          (t.pauseRenderingForSource = function (t) {
            (this.$19.set(t, !1),
              this.$20.resetSource(t, window.performance.now()),
              this.$21(t));
          }),
          (t.resumeRenderingForSource = function (t) {
            var e = this.$19.get(t);
            e != null &&
              (this.$19.delete(t),
              (e || this.$22.has(t)) && this.$16(t, "resume_rendering"));
          }),
          (t.onPeerVideoInactive = function (t) {
            this.$20.resetSource(t, window.performance.now());
          }),
          (t.$21 = function (t) {
            this.$2 !==
              o("WAWebVoipVideoRendererInterface").WAWebVoipVideoRendererType
                .WEBCODECS_H264 ||
              o("WAWebABProps").getABPropConfigValue(
                "enable_webcodec_require_keyframe",
              ) !== !0 ||
              (o("WALogger").LOG(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] resetWebCodecs ",
                    " \u2014 await keyframe",
                  ])),
                t.key,
              ),
              this.$20.resetSource(t, window.performance.now()),
              this.$23(t));
          }),
          (t.$23 = function (t) {
            this.$22.set(t, 0);
            var e = this.$12.get(t);
            if (e)
              for (var n of e) {
                var a = n[0],
                  i = this.$17.get(a);
                (i instanceof
                  o("WAWebVoipVideoWebCodecsRenderer")
                    .WAWebVoipVideoWebCodecsRenderer ||
                  i instanceof r("WAWebVoipVideoOffThreadRendererStub")) &&
                  i.requireKeyframe();
              }
          }),
          (t.unregisterVideoCanvas = function (t) {
            (this.unassignCanvas(t),
              this.$24(t),
              (this.$7 = this.$7.filter(function (e) {
                return e.canvas !== t;
              })));
          }),
          (t.onVideoFrameWasmToJs = function (t, n, r, a, i, l, s, u) {
            var e;
            this.$25(t, r, a, i);
            var c =
              (e = o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.cast(l)) !=
              null
                ? e
                : o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.UNKNOWN;
            if (
              (!t.isSelf() && !this.$26 && !this.$15.isEnabled() && this.$27(),
              this.$15.isEnabled() && !t.isSelf())
            ) {
              this.$15.enqueueVideoFrame({
                source: t,
                frameBuffer: n,
                width: r,
                height: a,
                orientation: i,
                format: c,
                timestamp: s,
                isKeyFrame: u,
              });
              return;
            }
            this.$28(t, n, r, a, i, c, s, u);
          }),
          (t.onSelfPreviewVideoFrame = function (t, n, r, a) {
            var e = o(
              "WAWebVoipVideoRenderSource",
            ).WAWebVoipVideoRenderSource.self(
              o("WAWebVoipVideoRenderSource").WAWebVoipVideoRenderStream.CAMERA,
            );
            try {
              this.$25(e, n, r, a);
              var i = this.$12.get(e);
              if (i == null || this.$29(e, n, r, !1)) return;
              var l = this.$30(i, t, a);
              this.$31(e, l, window.performance.now());
            } finally {
              t.close();
            }
          }),
          (t.$25 = function (t, n, r, a) {
            var e;
            t.isSelf()
              ? (o("WAWebVoipPerfMeasurement").endMeasurement(
                  o("WAWebVoipPerfMeasurement").PerfMeasurement
                    .FIRST_CAMERA_FRAME,
                ),
                o("WAWebVoipSelfVideoFrameSignal").notifySelfVideoFrame(
                  t.stream,
                ))
              : o("WAWebVoipPerfMeasurement").endMeasurement(
                  o("WAWebVoipPerfMeasurement").PerfMeasurement
                    .FIRST_PEER_FRAME,
                );
            var i = this.$32.get(t);
            i != null
              ? ((i.frameCount += 1),
                (i.lastFrameTimestampMs = window.performance.now()),
                (i.lastWidth = n),
                (i.lastHeight = r))
              : this.$32.set(t, {
                  frameCount: 1,
                  lastFrameTimestampMs: window.performance.now(),
                  lastWidth: n,
                  lastHeight: r,
                });
            var l =
              (e = o("WAWebVoipMediaEnums").Orientation.cast(a)) != null
                ? e
                : o("WAWebVoipMediaEnums").Orientation.Normal;
            this.$33(t, l, n, r);
            var s =
                l === o("WAWebVoipMediaEnums").Orientation.Rotate90 ||
                l === o("WAWebVoipMediaEnums").Orientation.Rotate270,
              u = s ? r : n,
              c = s ? n : r,
              d = this.$34.get(t);
            if (d == null || d.width !== u || d.height !== c) {
              this.$34.set(t, { width: u, height: c });
              for (var m of this.$35) m(t, u, c);
            }
          }),
          (t.$33 = function (t, n, r, a) {
            var e = this.$36.get(t),
              i = Date.now(),
              l = e == null || e.orientation !== n;
            if (
              o("WAWebVoipMediaEnums").shouldLogOrientationDiagnostics({
                elapsedMsSinceLastLog: e == null ? 0 : i - e.loggedAtMs,
                hasLoggedSnapshot: e != null,
                orientationStateChanged: l,
              })
            ) {
              this.$36.set(t, { loggedAtMs: i, orientation: n });
              var s = t.isSelf() ? 1 : 0,
                u = n;
              l
                ? o("WALogger").WARN(
                    f ||
                      (f = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [orient_render_v1] self=",
                        " orientation=",
                        " coded=",
                        "x",
                        "",
                      ])),
                    s,
                    u,
                    r,
                    a,
                  )
                : o("WALogger").LOG(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [orient_render_v1] self=",
                        " orientation=",
                        " coded=",
                        "x",
                        "",
                      ])),
                    s,
                    u,
                    r,
                    a,
                  );
            }
          }),
          (t.getVideoDimensions = function (t) {
            var e;
            return (e = this.$34.get(t)) != null ? e : null;
          }),
          (t.hasCanvasForSource = function (t) {
            var e = this.$12.get(t);
            return e != null && e.size > 0;
          }),
          (t.getDecodeStatsForSource = function (t) {
            var e;
            return (e = this.$32.get(t)) != null ? e : null;
          }),
          (t.getLastPaintTimestampMsForSource = function (t) {
            var e;
            return (e = this.$37.get(t)) != null ? e : null;
          }),
          (t.addVideoDimensionChangeListener = function (t) {
            var e = this;
            return (
              this.$35.add(t),
              function () {
                e.$35.delete(t);
              }
            );
          }),
          (t.hasReceivedFirstFrameForSource = function (t) {
            return this.$13.has(t);
          }),
          (t.resetFirstFrameReceivedForSource = function (t) {
            this.$13.delete(t) && this.$14(t);
          }),
          (t.addFirstFrameReceivedListener = function (t) {
            var e = this;
            return (
              this.$38.add(t),
              function () {
                e.$38.delete(t);
              }
            );
          }),
          (t.hasRenderedFirstFrameForCanvas = function (t) {
            return this.$11.has(t);
          }),
          (t.addFirstFrameRenderedListenerForCanvas = function (t, n) {
            var e = this,
              r = this.$39.get(t);
            return (
              r == null && ((r = new Set()), this.$39.set(t, r)),
              r.add(n),
              function () {
                var o, a;
                ((o = r) == null || o.delete(n),
                  ((a = r) == null ? void 0 : a.size) === 0 &&
                    e.$39.get(t) === r &&
                    e.$39.delete(t));
              }
            );
          }),
          (t.$14 = function (t) {
            for (var e of this.$38)
              try {
                e(t);
              } catch (e) {
                o("WALogger").ERROR(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: VideoRendererRegistry: firstFrameReceivedListener error: ",
                      "",
                    ])),
                  e,
                );
              }
          }),
          (t.$40 = function (t) {
            var e;
            if (!(!this.$10.has(t) || this.$11.has(t))) {
              this.$11.add(t);
              var n = Array.from((e = this.$39.get(t)) != null ? e : []);
              for (var r of n)
                try {
                  r();
                } catch (e) {
                  o("WALogger").ERROR(
                    y ||
                      (y = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: VideoRendererRegistry: canvas first-frame listener error: ",
                        "",
                      ])),
                    e,
                  );
                }
            }
          }),
          (t.onCanvasResize = function (t, n, r) {
            try {
              var e = this.$17.get(t);
              if (!e) return;
              var a = this.$41.get(t);
              if (a != null && a.height === r && a.width === n) return;
              (e.onCanvasResize(n, r),
                this.$41.set(t, { height: r, width: n }));
            } catch (e) {
              o("WALogger").ERROR(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: VideoRendererRegistry: onCanvasResize : ",
                    "",
                  ])),
                e,
              );
            }
          }),
          (t.setCoverFit = function (t, n) {
            try {
              var e = this.$17.get(t);
              if (!e) return;
              e.setCoverFit(n);
            } catch (e) {
              o("WALogger").ERROR(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: VideoRendererRegistry: setCoverFit : ",
                    "",
                  ])),
                e,
              );
            }
          }),
          (t.setZoom = function (t, n) {
            try {
              var e;
              (e = this.$17.get(t)) == null || e.setZoom(n);
            } catch (e) {
              o("WALogger").ERROR(
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: VideoRendererRegistry: setZoom : ",
                    "",
                  ])),
                e,
              );
            }
          }),
          (t.requestKeyFrameForCanvas = function (t) {
            var e = this.$10.get(t);
            e != null && this.$16(e, "canvas_request");
          }),
          (t.$16 = async function (t, n) {
            n === void 0 && (n = "unspecified");
            var e = t.wid;
            if (e != null) {
              if (!e.isUser()) {
                this.$42.has(t) ||
                  (this.$42.add(t),
                  o("WALogger")
                    .WARN(
                      S ||
                        (S = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: VideoRendererRegistry: keyframe request unsupported for non-user source=",
                          " reason=",
                          "",
                        ])),
                      t.key,
                      n,
                    )
                    .sendLogs("voip-keyframe-request-non-user-source"));
                return;
              }
              var a = Date.now();
              if (!this.$43.has(t)) {
                var i = this.$44.get(t);
                if (!(i != null && a - i < X)) {
                  (this.$43.add(t), this.$44.set(t, a));
                  try {
                    var l = await o(
                      "WAWebVoipStackInterface",
                    ).getVoipStackInterface();
                    if ((l == null ? void 0 : l.type) !== "web") return;
                    var s = await l.requestKeyFrame(e, t.isScreenShare());
                    s !== 0 &&
                      o("WALogger").ERROR(
                        R ||
                          (R = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: VideoRendererRegistry: requestKeyFrameForSource failed: ",
                            "",
                          ])),
                        s,
                      );
                  } catch (e) {
                    o("WALogger")
                      .ERROR(
                        L ||
                          (L = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: VideoRendererRegistry: requestKeyFrameForSource threw reason=",
                            "",
                          ])),
                        n,
                      )
                      .catching(r("getErrorSafe")(e))
                      .sendLogs("voip-keyframe-request-threw", {
                        sampling: 0.01,
                      });
                  } finally {
                    this.$43.delete(t);
                  }
                }
              }
            }
          }),
          (t.$28 = function (t, n, r, o, a, i, l, s) {
            var e = this.$12.get(t);
            if (e && !this.$29(t, r, o, s)) {
              var u = window.performance.now();
              this.$45(e, t, i, l, s, u);
              var c = this.$46(n, r, o, i),
                d = this.$47(e, t, n, r, o, a, c, l, s);
              this.$31(t, d, u);
            }
          }),
          (t.$46 = function (t, n, r, a) {
            return a !== o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.I420 ||
              !this.$1 ||
              this.$2 ===
                o("WAWebVoipVideoRendererInterface").WAWebVoipVideoRendererType
                  .WEBCODECS_H264 ||
              this.$2 ===
                o("WAWebVoipVideoRendererInterface").WAWebVoipVideoRendererType
                  .VIDEOFRAME
              ? a
              : o("WAWebVoipVideoI420ToNv12").convertI420ToNv12InPlace(t, n, r)
                ? o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.NV12
                : a;
          }),
          (t.$31 = function (t, n, r) {
            (n &&
              (this.$37.set(t, r), t.isSelf() || this.$20.markRendered(t, r)),
              n && !this.$13.has(t) && (this.$13.add(t), this.$14(t)));
          }),
          (t.$29 = function (t, n, r, a) {
            if (this.$19.has(t)) return (a && this.$19.set(t, !0), !0);
            var e = this.$22.get(t);
            if (e != null)
              if (a)
                (o("WALogger").LOG(
                  E ||
                    (E = babelHelpers.taggedTemplateLiteralLoose([
                      "[VideoRendererRegistry] keyframe rcvd ",
                      " after ",
                      " drops \u2014 resume",
                    ])),
                  t.key,
                  e,
                ),
                  this.$22.delete(t));
              else {
                if (e < K) return (this.$22.set(t, e + 1), !0);
                (o("WALogger").LOG(
                  k ||
                    (k = babelHelpers.taggedTemplateLiteralLoose([
                      "[VideoRendererRegistry] keyframe timeout ",
                      " ",
                      " drops \u2014 reactive",
                    ])),
                  t.key,
                  K,
                ),
                  this.$22.delete(t));
              }
            return n % 2 !== 0 || r % 2 !== 0
              ? (o("WALogger").ERROR(
                  I ||
                    (I = babelHelpers.taggedTemplateLiteralLoose([
                      "[VideoRendererRegistry] renderFrame: odd frame ",
                      "x",
                      "",
                    ])),
                  n,
                  r,
                ),
                !0)
              : !1;
          }),
          (t.$45 = function (t, n, r, a, i, l) {
            if (
              !(
                n.isSelf() ||
                (r !== o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264 &&
                  r !== o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1) ||
                !this.$48(t)
              )
            ) {
              (this.$49 === 0 && this.$50(), this.$49++);
              var e = this.$20.observe({
                  isKeyFrame: i,
                  nowMs: l,
                  rtpTimestamp: a,
                  source: n,
                }),
                s = e.episodeStarted;
              s &&
                o("WALogger").WARN(
                  T ||
                    (T = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: VideoRendererRegistry: out-of-order delta frame for ",
                      " ts=",
                      ", decoder reference chain broken until next keyframe",
                    ])),
                  J(n),
                  a,
                );
            }
          }),
          (t.$50 = function () {
            var e = o("WAWebVoipGatingUtils").isAvSyncStrictFifoDrainEnabled()
              ? 1
              : 0;
            return (this.$20.setOrderingMode(e), e);
          }),
          (t.$48 = function (t) {
            for (var e of t.keys()) if (this.$17.has(e)) return !0;
            return !1;
          }),
          (t.$47 = function (t, n, r, a, i, l, s, u, c) {
            var e = !1;
            for (var d of t.entries()) {
              var m = d[0],
                p = d[1],
                _ = this.$17.get(m);
              if (_)
                try {
                  var f;
                  (_.renderFrame({
                    format: s,
                    frameBuffer: r,
                    height: i,
                    isKeyFrame: c,
                    mirror: p,
                    orientation:
                      (f = o("WAWebVoipMediaEnums").Orientation.cast(l)) != null
                        ? f
                        : o("WAWebVoipMediaEnums").Orientation.Normal,
                    timestamp: u,
                    width: a,
                  }),
                    (e = !0));
                } catch (e) {
                  if (
                    e instanceof
                    o("WAWebVoipVideoWebCodecsRenderer").KeyFrameNeededError
                  ) {
                    this.$16(n, "renderer_need_keyframe");
                    continue;
                  }
                  o("WALogger").ERROR(
                    D ||
                      (D = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: VideoRendererRegistry: renderFrame: ",
                        "",
                      ])),
                    e,
                  );
                }
            }
            return e;
          }),
          (t.$30 = function (t, n, a) {
            if (
              this.$4 ===
              o("WAWebVoipVideoRendererInterface")
                .WAWebVoipVideoRendererThreadingMode.MAIN_THREAD
            )
              return !1;
            var e = !1;
            for (var i of t.entries()) {
              var l,
                s = i[0],
                u = i[1],
                c = this.$17.get(s);
              if (c instanceof r("WAWebVoipVideoOffThreadRendererStub")) {
                var d = c.renderVideoFrame({
                  frame: n,
                  mirror: u,
                  orientation:
                    (l = o("WAWebVoipMediaEnums").Orientation.cast(a)) != null
                      ? l
                      : o("WAWebVoipMediaEnums").Orientation.Normal,
                });
                (d === "failed" &&
                  (o("WALogger").WARN(
                    x ||
                      (x = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: VideoRendererRegistry: self-preview VideoFrame transfer failed, capture returns to bytes",
                      ])),
                  ),
                  o(
                    "WAWebVoipSelfPreviewVideoFrameSupport",
                  ).updateSelfPreviewVideoFrameSupport(!1)),
                  (e = e || d === "sent"));
              }
            }
            return e;
          }),
          (t.$5 = function (t) {
            var e;
            return (
              r("WAWebVoipVideoOffThreadRendererStub").checkAvailability()
                ? t ===
                  o("WAWebVoipVideoRendererInterface")
                    .WAWebVoipVideoRendererType.WEBGL
                  ? (e = o("WAWebVoipVideoRendererInterface")
                      .WAWebVoipVideoRendererThreadingMode.POOLED_WORKERS)
                  : (e = o("WAWebVoipVideoRendererInterface")
                      .WAWebVoipVideoRendererThreadingMode.SINGLE_WORKER)
                : (e = o("WAWebVoipVideoRendererInterface")
                    .WAWebVoipVideoRendererThreadingMode.MAIN_THREAD),
              o("WALogger").LOG(
                $ ||
                  ($ = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] threadingMode=",
                    " (compat)",
                  ])),
                e,
              ),
              e
            );
          }),
          (t.$3 = async function (t) {
            var e;
            return (
              (
                t != null
                  ? t
                  : await o(
                      "WAWebVoipVideoWebCodecsRenderer",
                    ).WAWebVoipVideoWebCodecsRenderer.checkAvailability()
              )
                ? (e = o("WAWebVoipVideoRendererInterface")
                    .WAWebVoipVideoRendererType.WEBCODECS_H264)
                : (await r("WAWebVoipVideoWebGPURenderer").checkAvailability())
                  ? (e = o("WAWebVoipVideoRendererInterface")
                      .WAWebVoipVideoRendererType.WEBGPU)
                  : r("WAWebVoipVideoWebGLRenderer").checkAvailability()
                    ? (e = o("WAWebVoipVideoRendererInterface")
                        .WAWebVoipVideoRendererType.WEBGL)
                    : (await o(
                          "WAWebVoipVideoRasterRenderer",
                        ).WAWebVoipVideoFrameRenderer.checkAvailability())
                      ? (e = o("WAWebVoipVideoRendererInterface")
                          .WAWebVoipVideoRendererType.VIDEOFRAME)
                      : (e = o("WAWebVoipVideoRendererInterface")
                          .WAWebVoipVideoRendererType.RASTER),
              o("WALogger").LOG(
                P ||
                  (P = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] rendererType=",
                    " (compat)",
                  ])),
                e,
              ),
              e
            );
          }),
          (t.$8 = function (t, a) {
            try {
              var e, i;
              if (this.$17.has(t)) throw r("err")("canvas already registered");
              var l = this.$2,
                s = this.$4;
              if (l == null || s == null)
                throw r("err")(
                  "init() must be called before registering canvases",
                );
              var u = { height: t.height, width: t.width };
              if (
                s !==
                o("WAWebVoipVideoRendererInterface")
                  .WAWebVoipVideoRendererThreadingMode.MAIN_THREAD
              ) {
                o("WALogger").LOG(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "[VideoRendererRegistry] offthread ",
                      " ",
                      " portal=",
                      "",
                    ])),
                  l,
                  s,
                  a,
                );
                var c = new (r("WAWebVoipVideoOffThreadRendererStub"))({
                  canvas: t,
                  portalMode: a,
                  rendererType: l,
                  softwareDecoderFallback: this.$1,
                  threadingMode: s,
                });
                (this.$17.set(t, c), this.$51(t, c, u));
                return;
              }
              var d = (e = t.ownerDocument) == null ? void 0 : e.defaultView,
                m =
                  d != null && d !== self && typeof d.VideoDecoder == "function"
                    ? d.VideoDecoder
                    : void 0,
                p =
                  l ===
                  o("WAWebVoipVideoRendererInterface")
                    .WAWebVoipVideoRendererType.WEBCODECS_H264
                    ? this.$52(
                        t,
                        (i =
                          n("cr:27644") == null
                            ? void 0
                            : n("cr:27644").withUrlVideoDecoderFault(m)) != null
                          ? i
                          : m,
                      )
                    : l ===
                        o("WAWebVoipVideoRendererInterface")
                          .WAWebVoipVideoRendererType.WEBGPU
                      ? new (r("WAWebVoipVideoWebGPURenderer"))(t)
                      : l ===
                          o("WAWebVoipVideoRendererInterface")
                            .WAWebVoipVideoRendererType.WEBGL
                        ? new (r("WAWebVoipVideoWebGLRenderer"))(t)
                        : l ===
                            o("WAWebVoipVideoRendererInterface")
                              .WAWebVoipVideoRendererType.VIDEOFRAME
                          ? new (o(
                              "WAWebVoipVideoRasterRenderer",
                            ).WAWebVoipVideoFrameRenderer)(t)
                          : new (o(
                              "WAWebVoipVideoRasterRenderer",
                            ).WAWebVoipVideoRasterRenderer)(t);
              (this.$17.set(t, p), this.$51(t, p, u));
            } catch (e) {
              o("WALogger").ERROR(
                M ||
                  (M = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: VideoRendererRegistry: registerCanvasToRegistry: ",
                    "",
                  ])),
                e,
              );
            }
          }),
          (t.$6 = function () {
            this.$1 &&
              this.$2 ===
                o("WAWebVoipVideoRendererInterface").WAWebVoipVideoRendererType
                  .WEBCODECS_H264 &&
              Y().catch(function (e) {
                o("WALogger").WARN(
                  w ||
                    (w = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: VideoRendererRegistry: decoder fallback did not preload: ",
                      "",
                    ])),
                  e,
                );
              });
          }),
          (t.$52 = function (t, n) {
            var e = this,
              r = new (o(
                "WAWebVoipVideoWebCodecsRenderer",
              ).WAWebVoipVideoWebCodecsRenderer)(t, n);
            return (
              this.$1 &&
                Y().then(
                  function (n) {
                    var o = n.enableDecoderFallback;
                    return o(r, function () {
                      return e.$53(t);
                    });
                  },
                  function (e) {
                    o("WALogger").WARN(
                      A ||
                        (A = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: VideoRendererRegistry: decoder fallback did not load: ",
                          "",
                        ])),
                      e,
                    );
                  },
                ),
              r
            );
          }),
          (t.$51 = function (t, n, r) {
            var e = this;
            (this.$41.set(t, r),
              n.setRenderCallback(function () {
                e.$40(t);
              }),
              n.setVideoEnhancement(this.$54.brightness, this.$54.sharpening),
              this.$55());
          }),
          (t.$55 = async function () {
            if (!this.$56) {
              this.$56 = !0;
              var e = this.$57;
              try {
                var t = await o(
                  "WAWebVoipStackInterface",
                ).getVoipStackInterface();
                if ((t == null ? void 0 : t.type) !== "web") return;
                var n = await Promise.all([
                    t.getVoipParam("options.video_brightness_setting"),
                    t.getVoipParam("options.video_sharpening_setting"),
                  ]),
                  r = n[0],
                  a = n[1];
                if (e !== this.$57) return;
                var i = Z(r),
                  l = Z(a);
                ((this.$54 = { brightness: i, sharpening: l }),
                  o("WALogger").LOG(
                    F ||
                      (F = babelHelpers.taggedTemplateLiteralLoose([
                        "[VideoRendererRegistry] video enhancement brightness=",
                        " sharpening=",
                        "",
                      ])),
                    i,
                    l,
                  ));
                for (var s of this.$17.values()) s.setVideoEnhancement(i, l);
              } catch (e) {
                o("WALogger").ERROR(
                  O ||
                    (O = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: VideoRendererRegistry: loadVideoEnhancement failed: ",
                      "",
                    ])),
                  e,
                );
              }
            }
          }),
          (t.resetVideoEnhancementState = function () {
            (this.$57++,
              (this.$56 = !1),
              (this.$54 = { brightness: 0, sharpening: 0 }),
              this.$36.clear());
            for (var e of this.$17.values()) e.setVideoEnhancement(0, 0);
          }),
          (t.reloadVideoEnhancement = function () {
            (this.$57++, (this.$56 = !1), this.$55());
          }),
          (t.$58 = function (t, n) {
            var e = this,
              r = o("WAWebVoipGatingUtils").isAvSyncStrictFifoDrainEnabled(),
              a = this.$50();
            (o("WALogger").LOG(
              B ||
                (B = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: VideoRendererRegistry: enabling A/V sync, sampleRate=",
                  " orderingMode=",
                  "",
                ])),
              t,
              a,
            ),
              this.$15.enable(
                t,
                function (t, n, r, o, a, i, l, s) {
                  e.$28(t, n, r, o, a, i, l, s);
                },
                n,
                function (t) {
                  (o("WALogger").WARN(
                    W ||
                      (W = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: VideoRendererRegistry: AV sync video reset for ",
                        ", requesting keyframe",
                      ])),
                    t.key,
                  ),
                    e.$21(t),
                    e.$16(t, "av_sync_video_reset"));
                },
                { strictFifoDrain: r },
              ),
              (this.$59 = function (t) {
                e.$15.reset();
              }),
              o("WAWebAudioDeviceEvents").AudioDeviceEvents.on(
                "speakerDeviceSelectionChanged",
                this.$59,
              ));
          }),
          (t.disableAVSync = function () {
            this.$15.isEnabled() &&
              (o("WALogger").LOG(
                q ||
                  (q = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: VideoRendererRegistry: disabling A/V sync",
                  ])),
              ),
              this.$15.disable());
            var e = this.$59;
            (e != null &&
              (o("WAWebAudioDeviceEvents").AudioDeviceEvents.off(
                "speakerDeviceSelectionChanged",
                e,
              ),
              (this.$59 = null)),
              (this.$26 = !1));
          }),
          (t.consumeAVSyncMetrics = function () {
            return this.$15.consumeMetrics();
          }),
          (t.peekPerParticipantAVSyncMetrics = function (t) {
            return this.$15.peekPerParticipantMetrics(t);
          }),
          (t.onDecoderFatalError = function () {
            this.$60++;
          }),
          (t.onDecoderFallbackEvent = function (t, n, r, a) {
            if (!(t.type === "software_frame_rendered" && !this.$53(r))) {
              var e = window.performance.now();
              Y().then(
                function (r) {
                  var o = r.handleDecoderFallbackWorkerEvent;
                  return o(t, e, n, a);
                },
                function (e) {
                  if (t.type !== "requested") {
                    o("WALogger").WARN(
                      U ||
                        (U = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: VideoRendererRegistry: decoder fallback did not load, dropped a ",
                          " report: ",
                          "",
                        ])),
                      t.type,
                      e,
                    );
                    return;
                  }
                  (o("WALogger").ERROR(
                    V ||
                      (V = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: VideoRendererRegistry: decoder fallback did not load: ",
                        "",
                      ])),
                    e,
                  ),
                    n());
                },
              );
            }
          }),
          (t.$53 = function (t) {
            var e;
            return (
              t != null &&
              ((e = this.$10.get(t)) == null ? void 0 : e.isSelf()) === !1
            );
          }),
          (t.consumeWebCodecsFatalErrorCount = function () {
            var e = this.$60;
            return ((this.$60 = 0), e);
          }),
          (t.consumeWebCodecsDecodeOrderMetrics = function () {
            var e = this.$20.consume(window.performance.now()),
              t = this.$49;
            return ((this.$49 = 0), t === 0 ? null : e);
          }),
          (t.removeParticipantAVSync = function (t) {
            var e = window.performance.now();
            for (var n of [
              o("WAWebVoipVideoRenderSource").WAWebVoipVideoRenderStream.CAMERA,
              o("WAWebVoipVideoRenderSource").WAWebVoipVideoRenderStream
                .SCREEN_SHARE,
            ]) {
              var r = o(
                "WAWebVoipVideoRenderSource",
              ).WAWebVoipVideoRenderSource.peer(t, n);
              (this.$15.removeParticipant(r), this.$20.resetSource(r, e));
            }
          }),
          (t.$27 = async function () {
            this.$26 = !0;
            try {
              var e,
                t = await o(
                  "WAWebVoipAudioCaptureAndPlayback",
                ).waitForPlaybackStart(Q);
              if (!t) {
                ((this.$26 = !1),
                  o("WALogger").WARN(
                    H ||
                      (H = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: VideoRendererRegistry: timed out waiting ",
                        "ms for audio playback start before enabling A/V sync",
                      ])),
                    Q,
                  ));
                return;
              }
              var n =
                  await o("WAWebBackendApi").frontendSendAndReceive(
                    "initializeVoipWasm",
                  ),
                r =
                  (e = o(
                    "WAWebVoipAudioPlaybackState",
                  ).getPlaybackSampleRate()) != null
                    ? e
                    : 16e3;
              this.$58(r, function () {
                var e = n.getAudioPlaybackTimestamp(),
                  t = o(
                    "WAWebVoipAudioCaptureAndPlayback",
                  ).getEstimatedPlaybackOutputLagSamples();
                return Math.max(0, e - t);
              });
            } catch (e) {
              ((this.$26 = !1),
                o("WALogger").ERROR(
                  G ||
                    (G = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: VideoRendererRegistry: initAVSync failed: ",
                      "",
                    ])),
                  e,
                ));
            }
          }),
          (t.$18 = function (t) {
            (this.$61(t), this.$13.delete(t) && this.$14(t));
          }),
          (t.$61 = function (t) {
            (this.$12.delete(t),
              this.$19.delete(t),
              this.$22.delete(t),
              this.$44.delete(t),
              this.$43.delete(t),
              this.$42.delete(t),
              this.$34.delete(t),
              this.$36.delete(t),
              this.$32.delete(t),
              this.$37.delete(t),
              this.$20.resetSource(t, window.performance.now()));
          }),
          (t.$24 = function (t) {
            try {
              var e = this.$17.get(t);
              if (!e) return;
              (e.cleanup(),
                this.$17.delete(t),
                this.$41.delete(t),
                this.$11.delete(t),
                this.$39.delete(t));
              var n = this.$10.get(t);
              if (n != null) {
                this.$10.delete(t);
                var r = this.$12.get(n);
                r != null &&
                  (r.delete(t),
                  r.size === 0 && (this.$61(n), this.$13.delete(n)));
              }
              o("WALogger").LOG(
                z ||
                  (z = babelHelpers.taggedTemplateLiteralLoose([
                    "[VideoRendererRegistry] unregister canvas, left=",
                    "",
                  ])),
                this.$17.size,
              );
            } catch (e) {
              o("WALogger").ERROR(
                j ||
                  (j = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: VideoRendererRegistry: unregisterCanvasFromRegistry: ",
                    "",
                  ])),
                e,
              );
            }
          }),
          e
        );
      })(),
      ne = new te();
    ((l.WAWebVoipVideoRendererRegistry = te), (l.videoRendererRegistry = ne));
  },
  98,
);
