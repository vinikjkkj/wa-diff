__d(
  "WAWebVoipVideoCaptureOffThread",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebUA",
    "WAWebVoipCaptureClock",
    "WAWebVoipJsWorkerThread",
    "WAWebVoipMediaEnums",
    "WAWebVoipPopoutWindowState",
    "WAWebVoipPthreadHardening",
    "WAWebVoipPthreadWorkerFields",
    "WAWebVoipSelfPreviewVideoFrameSupport",
    "WAWebVoipVideoFrameConsumedSignal",
    "WAWebVoipVideoFrameCtor",
    "WAWebVoipVideoFrameProcessor",
    "WAWebVoipVideoRendererInterface",
    "WAWebVoipWebCodecsEncoderState",
    "err",
    "nullthrows",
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
      ne,
      re,
      oe;
    function ae(e) {
      for (
        var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1;
        r < t;
        r++
      )
        n[r - 1] = arguments[r];
      self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
        level: 3,
        message: String.raw.apply(String, [{ raw: e }].concat(n)),
      });
    }
    function ie(e) {
      for (
        var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1;
        r < t;
        r++
      )
        n[r - 1] = arguments[r];
      self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
        level: 1,
        message: String.raw.apply(String, [{ raw: e }].concat(n)),
      });
    }
    var le = 2;
    function se(e) {
      for (
        var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1;
        r < t;
        r++
      )
        n[r - 1] = arguments[r];
      self.WhatsAppVoipWasmWorkerCompatibleCallbacks.loggingCallback({
        level: le,
        message: String.raw.apply(String, [{ raw: e }].concat(n)),
      });
    }
    var ue = "orientation",
      ce = 3;
    function de(e, t, n) {
      if (
        o("WAWebVoipPthreadHardening").isVoipWorkerLifecycleHardeningEnabled()
      ) {
        e.worker.postMessage(
          babelHelpers.extends({ type: "cmd", cmd: "jsWorkerCmd" }, t),
          n,
        );
        return;
      }
      e.worker.postMessage(babelHelpers.extends({ type: "jsWorkerCmd" }, t), n);
    }
    var me = n("$InternalEnum").Mirrored([
        "Uninitialized",
        "Initializing",
        "Ready",
        "Error",
      ]),
      pe = (function () {
        function t(e) {
          ((this.thread = null),
            (this.track = null),
            (this.$1 = null),
            (this.$2 = null),
            (this.$3 = null),
            (this.$4 = 0),
            (this.$5 = !1),
            (this.$6 = 0),
            (this.$7 = 0),
            (this.$8 = !1),
            (this.$9 = null),
            (this.$10 = !1),
            (this.$11 = !0),
            (this.$12 = null),
            (this.$13 = null),
            (this.$14 = null),
            (this.$15 = null),
            (this.$16 = null),
            (this.$17 = null),
            (this.$18 = !1),
            (this.$19 = !1),
            (this.$20 = 0),
            (this.$21 = -1),
            (this.$22 = -1),
            (this.$23 = 0),
            (this.$24 = null),
            (this.$25 = !1),
            (this.$26 = 0),
            (this.$27 = e));
        }
        var n = t.prototype;
        return (
          (n.startVideoCapture = async function (n) {
            var t,
              a,
              i,
              l = this,
              v = n.enableWebCodecsEncoderOutputWatchdog,
              S = v === void 0 ? !1 : v,
              R = n.height,
              L = n.maxFps,
              E = n.onVideoDataFnType,
              k = n.stream,
              I = n.useWebCodecsEncoder,
              T = n.videoFrameProcessor,
              D = n.webCodecsEncoderFallback,
              x = D === void 0 ? !1 : D,
              $ = n.webCodecsEncoderFault,
              P = n.width,
              N = "voip: wasm: [AV:startVideoCapture (offthread)]";
            o("WALogger").LOG(
              e || (e = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
              N,
            );
            var M = this.$1;
            M != null &&
              (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " waiting for a stop in flight",
                  ])),
                N,
              ),
              await M);
            var w = { width: P, height: R, maxFps: L },
              A = E === "onDesktopCaptureDataFromJs",
              F = I && o("WAWebUA").UA.isSafari && A,
              O = I && !F;
            ((this.$8 = O && !A), (this.$12 = O && !A && T != null ? T : null));
            var B =
                O &&
                !A &&
                o(
                  "WAWebVoipSelfPreviewVideoFrameSupport",
                ).isSelfPreviewVideoFrameSupported(),
              W = (function (e) {
                return ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                  e.useVideoElementCapture === !0
                  ? o("WAWebVoipMediaEnums").VideoCapturePath
                      .VideoElementWebCodecs
                  : ((typeof e == "object" && e !== null) ||
                        typeof e == "function") &&
                      e.useVideoElementCapture === !1 &&
                      e.useWebCodecsEncoder === !0
                    ? o("WAWebVoipMediaEnums").VideoCapturePath.WorkerWebCodecs
                    : o("WAWebVoipMediaEnums").VideoCapturePath.WorkerRaw;
              })({ useVideoElementCapture: O, useWebCodecsEncoder: I }),
              q = "requestVideoFrameCallback" in HTMLVideoElement.prototype;
            (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " capture path: webcodecs=",
                  " outputWatchdog=",
                  " videoElement=",
                  " presentationOrientationFix=",
                  " safariScreenShareWorkerMSTP=",
                  " rVFC=",
                  " MSTP=",
                  "",
                ])),
              N,
              String(I),
              String(S),
              String(O),
              String(this.$8),
              String(F),
              String(q),
              String(!O && "MediaStreamTrackProcessor" in window),
            ),
              (this.track = k.getVideoTracks()[0]));
            var U =
                (t = this.track) == null || t.getSettings == null
                  ? void 0
                  : t.getSettings(),
              V = U == null ? void 0 : U.height,
              H = U == null ? void 0 : U.width,
              G = U == null ? void 0 : U.facingMode,
              z = G === "environment";
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " got video track, facingMode=",
                  "",
                ])),
              N,
              G != null ? G : "unknown",
            );
            var j = null;
            if (O)
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " using video-element capture (WebCodecs)",
                  ])),
                N,
              );
            else if (!F && "MediaStreamTrackProcessor" in window) {
              var K = this.track;
              if (K == null) {
                o("WALogger")
                  .ERROR(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " track is null when creating MediaStreamTrackProcessor",
                      ])),
                    N,
                  )
                  .sendLogs("voip: off-thread: track null for processor");
                return;
              }
              ((j = {
                readable: await new MediaStreamTrackProcessor({ track: K })
                  .readable,
              }),
                o("WALogger").LOG(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " (Chrome) got MediaStreamTrackProcessor readable",
                    ])),
                  N,
                ));
            } else {
              var Q = this.track;
              if (Q == null) {
                o("WALogger")
                  .ERROR(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " track is null for Safari capture path",
                      ])),
                    N,
                  )
                  .sendLogs("voip: off-thread: track null for safari");
                return;
              }
              ((j = { track: Q }), (this.track = null));
            }
            var X = await r("WAWebVoipJsWorkerThread").create(
              void 0,
              "legacy-pj",
              (a = this.$27) == null ? void 0 : a.call(this),
            );
            ((this.thread = X),
              o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " Created worker thread",
                  ])),
                N,
              ),
              (this.$6 = P),
              (this.$7 = R),
              (this.$4 = 0),
              (this.$5 = !1),
              o("WALogger").LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " requested=",
                    "x",
                    " actualTrack=",
                    "x",
                    " isBackCamera=",
                    "",
                  ])),
                N,
                this.$6,
                this.$7,
                String(H != null ? H : "na"),
                String(V != null ? V : "na"),
                String(z),
              ));
            var Y = o("WAWebVoipMediaEnums").computeVideoOrientation(0, z);
            (o("WALogger").LOG(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " initial device orientation: ",
                  "",
                ])),
              N,
              Y,
            ),
              de(
                X,
                {
                  jsWorkerCmd: "startVideoCapture",
                  params: w,
                  captureObject: j,
                  onVideoDataFnType: E,
                  useWebCodecsEncoder: I,
                  videoElementCapture: O,
                  enableWebCodecsEncoderOutputWatchdog: S,
                  webCodecsEncoderFault: $,
                  webCodecsEncoderFallback: x,
                  normalizeVideoElementPresentationFrames: this.$8,
                  initialOrientationValue: Y,
                  isScreenShare: A,
                  interruptCaptureOnStop: o(
                    "WAWebVoipPthreadHardening",
                  ).isVoipWorkerLifecycleHardeningEnabled(),
                  selfPreviewVideoFrame: B,
                },
                j != null ? Object.values(j) : [],
              ),
              o("WALogger").LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " Sent startVideoCapture message to worker thread",
                  ])),
                N,
              ),
              (i = this.$24) == null || i.call(this),
              (this.$24 = B
                ? o(
                    "WAWebVoipSelfPreviewVideoFrameSupport",
                  ).subscribeToSelfPreviewVideoFrameLoss(function () {
                    de(X, { jsWorkerCmd: "disableSelfPreviewVideoFrame" });
                  })
                : null));
            var J = function () {
              var e,
                t,
                n,
                r,
                a,
                i,
                s = o("WAWebVoipMediaEnums").computeVideoOrientation(l.$4, z),
                u = globalThis.screen,
                c = u != null ? u[ue] : null,
                d = c == null ? void 0 : c.angle,
                m = (e = l.$9) == null ? void 0 : e.videoHeight,
                p = (t = l.$9) == null ? void 0 : t.videoWidth,
                _ = {
                  actualTrackHeight: typeof V == "number" ? V : null,
                  actualTrackWidth: typeof H == "number" ? H : null,
                  capturePath: W,
                  isBackCamera: z,
                  isScreenShare: A,
                  maxTouchPoints:
                    (n =
                      (r = globalThis.navigator) == null
                        ? void 0
                        : r.maxTouchPoints) != null
                      ? n
                      : 0,
                  requestedHeight: l.$7,
                  requestedWidth: l.$6,
                  screenAngle: typeof d == "number" ? d : null,
                  screenType:
                    (a = c == null ? void 0 : c.type) != null ? a : null,
                  sensorOffset: l.$4,
                  videoHeight: typeof m == "number" && m > 0 ? m : null,
                  videoWidth: typeof p == "number" && p > 0 ? p : null,
                };
              (o("WALogger").LOG(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " [orient] screenAngle=",
                    " screenType=",
                    " sent=",
                    " sensorOffset=",
                    " isBackCamera=",
                    " capturePath=",
                    "",
                  ])),
                N,
                String(d),
                (i = _.screenType) != null ? i : "unknown",
                s,
                l.$4,
                String(z),
                W,
              ),
                de(X, {
                  jsWorkerCmd: "updateDeviceOrientation",
                  diagnostics: _,
                  orientationValue: s,
                }));
            };
            ((this.$3 = J), window.addEventListener("orientationchange", J));
            try {
              var Z = globalThis.screen,
                ee = Z != null ? Z[ue] : null;
              ee == null || ee.addEventListener("change", J);
            } catch (e) {}
            if ((J(), this.$2 != null && this.$2(), I)) {
              this.$2 = o(
                "WAWebVoipWebCodecsEncoderState",
              ).subscribeToEncodeParamsChanges(function (e) {
                de(X, {
                  jsWorkerCmd: "updateWebCodecsEncodeParams",
                  params: e,
                });
              });
              var te = o(
                "WAWebVoipWebCodecsEncoderState",
              ).getAllWebCodecsEncodeParams();
              for (var ne of te) {
                var re = ne[0],
                  oe = ne[1];
                (o("WALogger").LOG(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " seeding encode params for stream ",
                      ": ",
                      "x",
                      " ",
                      "bps ",
                      "fps",
                    ])),
                  N,
                  re,
                  oe.targetWidth,
                  oe.targetHeight,
                  oe.targetBitrateBps,
                  oe.targetFps,
                ),
                  de(X, {
                    jsWorkerCmd: "updateWebCodecsEncodeParams",
                    params: oe,
                  }));
              }
            }
            O && this.$28(k, X, q, z);
          }),
          (n.$28 = function (t, n, r, a) {
            var e,
              i,
              l,
              s = this,
              u = "voip: [AV:videoElementCapture]";
            ((this.$10 = !1),
              (this.$11 = !0),
              (this.$18 = !1),
              (this.$19 = !1),
              (this.$21 = -1),
              (this.$22 = -1),
              (this.$23 = 0),
              (this.$25 = !1),
              (this.$26 = 0),
              this.$9 != null &&
                ((this.$9.srcObject = null),
                this.$9.remove(),
                (this.$9 = null)));
            var c =
                (e =
                  (i = o("WAWebVoipPopoutWindowState").getPopoutWindow()) ==
                  null
                    ? void 0
                    : i.document) != null
                  ? e
                  : null,
              d = c != null ? c : document,
              m = d.createElement("video");
            (o("WALogger").LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " video element owner: ",
                  "",
                ])),
              u,
              c != null ? "popout" : "main",
            ),
              (m.srcObject = t),
              (m.autoplay = !0),
              (m.muted = !0),
              (m.playsInline = !0),
              m.setAttribute("aria-hidden", "true"),
              (m.style.cssText =
                "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;"));
            var p = (l = d.body) != null ? l : document.body;
            (p == null
              ? o("WALogger")
                  .ERROR(
                    S ||
                      (S = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " no document body to host capture video; first-frame may stall",
                      ])),
                    u,
                  )
                  .sendLogs("voip-offthread-capture-no-body")
              : p.appendChild(m),
              (this.$9 = m),
              m.addEventListener(
                "loadedmetadata",
                function () {
                  ((s.$4 = o("WAWebVoipMediaEnums").detectSensorOffset({
                    trackHeight: s.$7,
                    trackWidth: s.$6,
                    videoElHeight: m.videoHeight,
                    videoElWidth: m.videoWidth,
                  })),
                    (s.$5 = !0),
                    o("WALogger").LOG(
                      R ||
                        (R = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [orient] sensorOffset cached: ",
                          " track=",
                          "x",
                          " videoEl=",
                          "x",
                          "",
                        ])),
                      s.$4,
                      s.$6,
                      s.$7,
                      m.videoWidth,
                      m.videoHeight,
                    ),
                    s.$3 != null && s.$3());
                },
                { once: !0 },
              ),
              m.addEventListener("resize", function () {
                s.$3 != null && s.$3();
              }),
              this.$13 != null && this.$13(),
              (this.$13 = o(
                "WAWebVoipVideoFrameConsumedSignal",
              ).subscribeToVideoFrameConsumed(function () {
                s.$11 = !0;
              })));
            var _ = 33,
              f = ++this.$20,
              g = function (t) {
                if (
                  !(s.$10 || t !== s.$20) &&
                  (s.$29(m, n, a), !(s.$10 || t !== s.$20))
                ) {
                  var e = document.visibilityState === "visible",
                    i = o(
                      "WAWebVoipPopoutWindowState",
                    ).getIsPopoutWindowActiveAndVisible(),
                    l = e || i,
                    u = c != null ? i : e;
                  if (r && u)
                    m.requestVideoFrameCallback(function (e, n) {
                      var r = n.presentationTime;
                      s.$21 = typeof r == "number" ? r : -1;
                      var o = n.captureTime;
                      ((s.$22 = typeof o == "number" ? o : -1), g(t));
                    });
                  else {
                    if (s.$25) return;
                    if (l) {
                      var d;
                      ((s.$21 = -1), (s.$22 = -1));
                      var p =
                        i &&
                        (d = o(
                          "WAWebVoipPopoutWindowState",
                        ).getPopoutWindow()) != null
                          ? d
                          : window;
                      p.requestAnimationFrame(function () {
                        return g(t);
                      });
                    } else
                      ((s.$21 = -1),
                        (s.$22 = -1),
                        (s.$17 = window.setTimeout(function () {
                          return g(t);
                        }, _)));
                  }
                }
              },
              h = function () {
                (o("WALogger").LOG(
                  L ||
                    (L = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " video element playing, rVFC=",
                      "",
                    ])),
                  u,
                  String(r),
                ),
                  g(f));
              };
            ((this.$15 = function () {
              var e = document.visibilityState === "visible";
              (o("WALogger").LOG(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " visibility changed: ",
                    "",
                  ])),
                u,
                e ? "visible" : "hidden",
              ),
                (s.$21 = -1),
                (s.$22 = -1),
                s.$17 != null && (window.clearTimeout(s.$17), (s.$17 = null)));
              var t = ++s.$20;
              s.$10 || g(t);
            }),
              document.addEventListener("visibilitychange", this.$15),
              (this.$16 = function (e) {
                (o("WALogger").LOG(
                  k ||
                    (k = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " popout visibility changed: ",
                      " active=",
                      " hasWindow=",
                      "",
                    ])),
                  u,
                  e.visibilityState,
                  String(e.isCallActiveInPopoutWindow),
                  String(e.hasPopoutWindow),
                ),
                  (s.$21 = -1),
                  (s.$22 = -1),
                  s.$17 != null &&
                    (window.clearTimeout(s.$17), (s.$17 = null)));
                var t = ++s.$20;
                s.$10 || g(t);
              }),
              o(
                "WAWebVoipPopoutWindowState",
              ).WAWebVoipUiPopoutWindowEventEmitter.on(
                "popoutWindowVisibilityChanged",
                this.$16,
              ),
              m.play().then(h, function (e) {
                (o("WALogger").ERROR(
                  I ||
                    (I = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " video element play failed, retrying: ",
                      "",
                    ])),
                  u,
                  e,
                ),
                  (s.$14 = window.setTimeout(function () {
                    ((s.$14 = null),
                      !s.$10 &&
                        m.play().then(h, function (e) {
                          o("WALogger").ERROR(
                            T ||
                              (T = babelHelpers.taggedTemplateLiteralLoose([
                                "",
                                " play retry failed, no frames: ",
                                "",
                              ])),
                            u,
                            e,
                          );
                        }));
                  }, 500)));
              }));
          }),
          (n.$29 = function (t, n, a) {
            if (
              this.$11 &&
              !(
                t.readyState < t.HAVE_CURRENT_DATA ||
                t.videoWidth === 0 ||
                t.videoHeight === 0
              )
            )
              try {
                var e,
                  i = window.performance;
                try {
                  var l,
                    s = t.ownerDocument.defaultView;
                  i =
                    (l = s == null ? void 0 : s.performance) != null
                      ? l
                      : window.performance;
                } catch (e) {
                  this.$18 ||
                    (o("WALogger").LOG(
                      D ||
                        (D = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [AV:capture-skew] owner-window performance unavailable, using main window performance: ",
                          "",
                        ])),
                      e,
                    ),
                    (this.$18 = !0));
                }
                var u = i.now(),
                  c = i.timeOrigin,
                  d = typeof c == "number" && c > 0,
                  m = d ? c : Date.now() - u;
                !d &&
                  !this.$19 &&
                  (o("WALogger").LOG(
                    x ||
                      (x = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:capture-skew] performance.timeOrigin unavailable, using Date.now fallback",
                      ])),
                  ),
                  (this.$19 = !0));
                var p = u,
                  _ = "construct";
                this.$22 > 0
                  ? ((p = this.$22), (_ = "capture"))
                  : this.$21 > 0 && ((p = this.$21), (_ = "presentation"));
                var f = m + p,
                  g = function () {
                    return o("WAWebVoipCaptureClock").computeCaptureAgeMs(
                      m + i.now(),
                      f,
                    );
                  },
                  h = r("WAWebVoipVideoFrameCtor")();
                if (h == null) return;
                var y = new h(t, { timestamp: Math.round(f * 1e3) }),
                  C = globalThis.screen,
                  b = C != null ? C[ue] : null,
                  v = b == null ? void 0 : b.angle,
                  S = Fe(y),
                  R = this.$8
                    ? {
                        fallbackOrientation: o(
                          "WAWebVoipMediaEnums",
                        ).computeVideoOrientationForAngle(
                          this.$4,
                          a,
                          typeof v == "number" ? v : null,
                        ),
                        frameRotation: 0,
                        screenAngle: typeof v == "number" ? v : null,
                        screenType:
                          (e = b == null ? void 0 : b.type) != null ? e : null,
                        sensorOffsetInitialized: this.$5,
                      }
                    : void 0;
                if ((this.$23++, R != null && this.$23 <= 3)) {
                  var L, E, k;
                  o("WALogger").LOG(
                    $ ||
                      ($ = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [orient_pretransfer_v1] frame=",
                        "x",
                        " frameRot=",
                        " rawFrameRot=",
                        " fallback=",
                        " screenAngle=",
                        " screenType=",
                        " sensorReady=",
                        " normalize=",
                        "",
                      ])),
                    y.displayWidth,
                    y.displayHeight,
                    String((L = R.frameRotation) != null ? L : "na"),
                    String(S != null ? S : "na"),
                    R.fallbackOrientation,
                    String((E = R.screenAngle) != null ? E : "na"),
                    (k = R.screenType) != null ? k : "na",
                    R.sensorOffsetInitialized ? 1 : 0,
                    this.$8 ? 1 : 0,
                  );
                }
                if (this.$23 % 150 === 0) {
                  var I =
                      this.$21 > 0 ? (u - this.$21).toFixed(1) + "ms" : "n/a",
                    T = this.$22 > 0 ? (u - this.$22).toFixed(1) + "ms" : "n/a";
                  o("WALogger").LOG(
                    P ||
                      (P = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:capture-skew] video frame#",
                        " presentToConstruct=",
                        " captureToConstruct=",
                        " tsSource=",
                        " tsEpochMs=",
                        " nowMs=",
                        " wallClockSkewMs=",
                        "",
                      ])),
                    this.$23,
                    I,
                    T,
                    _,
                    f.toFixed(2),
                    u.toFixed(2),
                    (Date.now() - m - u).toFixed(1),
                  );
                }
                var M = this.$12,
                  w = o("WAWebVoipVideoFrameProcessor").shouldProcessFrame(M);
                ((this.$11 = !1),
                  M != null && w
                    ? this.$30(M, y, R, n, g)
                    : de(
                        n,
                        {
                          jsWorkerCmd: "deliverVideoFrame",
                          frame: y,
                          frameMetadata: R,
                          captureAgeMs: g(),
                        },
                        [y],
                      ),
                  (this.$25 = !1),
                  (this.$26 = 0));
              } catch (e) {
                if (this.$31(e)) return;
                (o("WALogger").ERROR(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:videoElementCapture] frame capture failed, stopping loop: ",
                      "",
                    ])),
                  e,
                ),
                  (this.$10 = !0));
              }
          }),
          (n.$30 = async function (t, n, r, a, i) {
            var e = null;
            try {
              e = await t.process(n);
            } catch (e) {
              o("WALogger").ERROR(
                M ||
                  (M = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:videoElementCapture] frame processing failed: ",
                    "",
                  ])),
                e,
              );
            }
            var l = this.thread === a && !this.$10;
            if (e == null) {
              l && (this.$11 = !0);
              return;
            }
            if (!l) {
              e.close();
              return;
            }
            try {
              de(
                a,
                {
                  jsWorkerCmd: "deliverVideoFrame",
                  frame: e,
                  frameMetadata: r,
                  captureAgeMs: i(),
                },
                [e],
              );
            } catch (t) {
              (e.close(),
                (this.$11 = !0),
                o("WALogger").ERROR(
                  w ||
                    (w = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:videoElementCapture] processed frame not delivered: ",
                      "",
                    ])),
                  t,
                ));
            }
          }),
          (n.$31 = function (t) {
            var e = this.track;
            if (!Ae(t) || e == null || e.readyState !== "live") return !1;
            if (e.muted) this.$26 = 0;
            else if (!this.$25 || (this.$26++, this.$26 > ce)) return !1;
            if (!this.$25) {
              var n;
              o("WALogger").WARN(
                A ||
                  (A = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:videoElementCapture] no video frame, waiting for camera: muted=",
                    " paused=",
                    "",
                  ])),
                String(e.muted),
                String((n = this.$9) == null ? void 0 : n.paused),
              );
            }
            return ((this.$25 = !0), !0);
          }),
          (n.stopVideoCapture = function () {
            var e = this;
            if (
              !o(
                "WAWebVoipPthreadHardening",
              ).isVoipWorkerLifecycleHardeningEnabled()
            )
              return this.$32();
            var t = this.$1;
            if (t != null) return t;
            var n = this.$32().finally(function () {
              e.$1 === n && (e.$1 = null);
            });
            return ((this.$1 = n), n);
          }),
          (n.$32 = async function () {
            var e,
              t = "voip: stopVideoCapture (offthread)";
            (o("WALogger").LOG(
              F || (F = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
              t,
            ),
              (this.$10 = !0),
              (this.$5 = !1),
              this.$9 != null &&
                ((this.$9.srcObject = null),
                this.$9.remove(),
                (this.$9 = null)),
              this.$13 != null && (this.$13(), (this.$13 = null)),
              (e = this.$24) == null || e.call(this),
              (this.$24 = null),
              this.$14 != null &&
                (window.clearTimeout(this.$14), (this.$14 = null)),
              this.$17 != null &&
                (window.clearTimeout(this.$17), (this.$17 = null)),
              this.$15 != null &&
                (document.removeEventListener("visibilitychange", this.$15),
                (this.$15 = null)),
              this.$16 != null &&
                (o(
                  "WAWebVoipPopoutWindowState",
                ).WAWebVoipUiPopoutWindowEventEmitter.off(
                  "popoutWindowVisibilityChanged",
                  this.$16,
                ),
                (this.$16 = null)));
            var n = this.$3;
            if (n != null) {
              window.removeEventListener("orientationchange", n);
              try {
                var r;
                (r = screen) == null ||
                  (r = r.orientation) == null ||
                  r.removeEventListener("change", n);
              } catch (e) {}
              this.$3 = null;
            }
            if (
              (this.$2 != null && (this.$2(), (this.$2 = null)),
              !o(
                "WAWebVoipPthreadHardening",
              ).isVoipWorkerLifecycleHardeningEnabled())
            ) {
              await this.$33();
              return;
            }
            (this.track != null && (this.track.stop(), (this.track = null)),
              await this.$34());
          }),
          (n.$34 = async function () {
            var e = this.thread;
            if (e != null) {
              this.thread = null;
              var t = function () {
                return Promise.resolve()
                  .then(function () {
                    return e.joinJsWorkerThread();
                  })
                  .catch(function (e) {
                    o("WALogger").WARN(
                      O ||
                        (O = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: stopVideoCapture (offthread) join failed: ",
                          "",
                        ])),
                      String(e),
                    );
                  });
              };
              try {
                de(e, { jsWorkerCmd: "stopVideoCapture" });
              } catch (e) {
                o("WALogger").WARN(
                  B ||
                    (B = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: stopVideoCapture (offthread) could not post stop: ",
                      "",
                    ])),
                  String(e),
                );
              }
              if (
                !o("WAWebVoipPthreadWorkerFields").isPthreadWorkerLoaded(
                  e.worker,
                )
              ) {
                (o("WALogger").LOG(
                  W ||
                    (W = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: stopVideoCapture (offthread) worker never loaded; not waiting for the join",
                    ])),
                ),
                  t());
                return;
              }
              await t();
            }
          }),
          (n.$33 = async function () {
            try {
              if (this.thread != null) {
                var e = this.thread;
                (de(e, { jsWorkerCmd: "stopVideoCapture" }),
                  await e.joinJsWorkerThread(),
                  (this.thread = null));
              }
            } finally {
              this.track != null && (this.track.stop(), (this.track = null));
            }
          }),
          t
        );
      })(),
      _e = !1,
      fe = !1,
      ge = [],
      he = null,
      ye = null,
      Ce = 0,
      be = 1,
      ve = {
        actualTrackHeight: null,
        actualTrackWidth: null,
        capturePath: o("WAWebVoipMediaEnums").VideoCapturePath.Unknown,
        isBackCamera: !1,
        isScreenShare: !1,
        maxTouchPoints: 0,
        requestedHeight: Ce,
        requestedWidth: Ce,
        screenAngle: null,
        screenType: null,
        sensorOffset: 0,
        videoHeight: null,
        videoWidth: null,
      },
      Se = 0,
      Re = null;
    function Le(e, t) {
      (e !== be &&
        ae(
          q ||
            (q = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [orient] worker orientation changed: ",
              " -> ",
              "",
            ])),
          be,
          e,
        ),
        (be = e),
        t != null && (ve = t));
    }
    var Ee = new Map();
    function ke() {
      return _e;
    }
    function Ie() {
      return fe;
    }
    function Te(e) {
      fe = e;
    }
    function De(e) {
      if (((_e = e), e)) {
        var t = ge;
        ((ge = []),
          t.forEach(function (e) {
            return e();
          }));
      }
    }
    function xe() {
      return _e
        ? Promise.resolve()
        : new Promise(function (e) {
            ge.push(e);
          });
    }
    function $e(e, t) {
      ((he = e), (ye = t));
    }
    function Pe() {
      ((he = null), (ye = null));
    }
    function Ne() {
      return be;
    }
    function Me(e) {
      be = e;
    }
    function we(e, t, n, r) {
      var a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p = ve,
        _ =
          (a = r == null ? void 0 : r.screenAngle) != null ? a : p.screenAngle,
        f = (i = r == null ? void 0 : r.screenType) != null ? i : p.screenType;
      if (
        !(
          p.capturePath === o("WAWebVoipMediaEnums").VideoCapturePath.Unknown ||
          p.isScreenShare ||
          p.requestedHeight === Ce ||
          p.requestedWidth === Ce
        )
      ) {
        var g = [
            t.frameRotation,
            t.orientation,
            t.source,
            n,
            p.isBackCamera,
            p.maxTouchPoints,
            _,
            f,
            p.sensorOffset,
          ].join("|"),
          h = Date.now(),
          y = g !== Re,
          C = Re != null;
        if (
          o("WAWebVoipMediaEnums").shouldLogOrientationDiagnostics({
            elapsedMsSinceLastLog: h - Se,
            hasLoggedSnapshot: C,
            orientationStateChanged: y,
          })
        ) {
          ((Re = g), (Se = h));
          var b = p.capturePath,
            v = t.source,
            S =
              "voip: [orient_snapshot_v1] path=" +
              b +
              " frameRot=" +
              String((l = t.frameRotation) != null ? l : "na") +
              " fallback=" +
              n +
              " chosen=" +
              t.orientation +
              " source=" +
              v +
              " screenAngle=" +
              String(_ != null ? _ : "na") +
              " screenType=" +
              (f != null ? f : "na") +
              " sensorOffset=" +
              p.sensorOffset +
              " back=" +
              (p.isBackCamera ? 1 : 0) +
              " touchPoints=" +
              p.maxTouchPoints +
              " screenShare=" +
              (p.isScreenShare ? 1 : 0) +
              " requested=" +
              p.requestedWidth +
              "x" +
              p.requestedHeight +
              " actualTrack=" +
              String((s = p.actualTrackWidth) != null ? s : "na") +
              "x" +
              String((u = p.actualTrackHeight) != null ? u : "na") +
              " video=" +
              String((c = p.videoWidth) != null ? c : "na") +
              "x" +
              String((d = p.videoHeight) != null ? d : "na") +
              " format=" +
              ((m = e.format) != null ? m : "na") +
              " coded=" +
              e.codedWidth +
              "x" +
              e.codedHeight +
              " display=" +
              e.displayWidth +
              "x" +
              e.displayHeight;
          y
            ? se(
                U || (U = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                S,
              )
            : ae(
                V || (V = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                S,
              );
        }
      }
    }
    function Ae(e) {
      return e instanceof DOMException && e.name === "InvalidStateError";
    }
    function Fe(e) {
      var t = e.rotation;
      return typeof t == "number" ? t : null;
    }
    function Oe(e, t, n) {
      var r,
        a = t != null ? t.frameRotation : Fe(e),
        i =
          (r = n != null ? n : t == null ? void 0 : t.fallbackOrientation) !=
          null
            ? r
            : be,
        l = o("WAWebVoipMediaEnums").resolveVideoFrameOrientation(a, i);
      return (we(e, l, i, t), l.orientation);
    }
    var Be = null,
      We = function () {
        return !1;
      },
      qe = !1;
    function Ue(e, t) {
      (t === void 0 &&
        (t = function () {
          return !1;
        }),
        (Be = e),
        (We = t));
    }
    function Ve(e, t, n) {
      var r = Be;
      if (r == null) {
        e.close();
        return;
      }
      var o = We() ? He(e, n) : e;
      r(o, t)
        .catch(function (e) {
          ie(
            H ||
              (H = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] deliverVideoFrame error: ",
                "",
              ])),
            e,
          );
        })
        .finally(function () {
          (Ge(o),
            o !== e && Ge(e),
            globalThis.postMessage({
              type: "waWasmWorkerCompatibleCallback",
              __name: "videoFrameConsumed",
            }));
        });
    }
    function He(e, t) {
      var n = r("WAWebVoipVideoFrameCtor")();
      if (t == null || n == null) return e;
      try {
        return new n(e, {
          timestamp: o("WAWebVoipCaptureClock").toLocalCaptureTimestampUs(
            o("WAWebVoipCaptureClock").getPerformanceEpochMs(
              globalThis.performance,
            ),
            t,
          ),
        });
      } catch (t) {
        return (
          qe ||
            ((qe = !0),
            se(
              G ||
                (G = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:capture-skew] re-stamp failed, frame keeps the capture-window timestamp: ",
                  "",
                ])),
              String(t),
            )),
          e
        );
      }
    }
    function Ge(e) {
      try {
        e.close();
      } catch (e) {}
    }
    async function ze(e) {
      var t = e.captureObject,
        n = e.initialOrientationValue,
        a = e.onVideoDataFnType,
        i = e.params,
        l = e.voipWasm,
        s = "voip: wasm: [AV:startVideoCaptureInWorker]",
        u = a === "onDesktopCaptureDataFromJs";
      try {
        var c = function (t, n) {
            (ae(
              K ||
                (K = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " raw frame size changed: ",
                  "x",
                  " -> ",
                  "x",
                  "",
                ])),
              s,
              m,
              p,
              t,
              n,
            ),
              (m = t),
              (p = n),
              (_ = Math.floor(t * n * 1.5)),
              l._free(f),
              (f = l._malloc(_)),
              (g = new Uint8Array(_)));
          },
          d = async function (t) {
            try {
              var e = o("WAWebVoipMediaEnums").formatEnumFromVideoFrameFormat(
                t.format,
              );
              if (e !== o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.NV12) {
                var n;
                throw r("err")(
                  "Unsupported video frame format " +
                    ((n = t.format) != null ? n : "null"),
                );
              }
              var d = r("nullthrows")(t.visibleRect),
                y = d.height,
                C = d.width;
              (C !== m || y !== p) && c(C, y);
              var b = Oe(
                t,
                void 0,
                o("WAWebVoipMediaEnums").Orientation.Normal,
              );
              (h < 3 &&
                (h++,
                ae(
                  Q ||
                    (Q = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " [orient] frame#",
                      " orientation=",
                      " frameSize=",
                      "x",
                      "",
                    ])),
                  s,
                  h,
                  b,
                  m,
                  p,
                )),
                await t.copyTo(g),
                l.GROWABLE_HEAP_U8().set(g, f),
                l[a](f, _, m, p, i.maxFps, e, b),
                self.WhatsAppVoipWasmWorkerCompatibleCallbacks.onVideoFrameWasmToJs(
                  {
                    userJid: o("WAWebVoipVideoRendererInterface")
                      .selfPreviewJid,
                    frameBuffer: g.buffer,
                    width: m,
                    height: p,
                    format: e,
                    orientation: b,
                    timestamp: 0,
                    isKeyFrame: !1,
                    isScreenShare: u,
                  },
                ));
            } catch (e) {
              ie(
                X ||
                  (X = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " video processing error: ",
                    "",
                  ])),
                s,
                e,
              );
            }
          };
        (ae(z || (z = babelHelpers.taggedTemplateLiteralLoose(["", ""])), s),
          (_e = !1),
          n != null &&
            ((be = n),
            ae(
              j ||
                (j = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " initial orientation: ",
                  "",
                ])),
              s,
              n,
            )));
        var m = i.width,
          p = i.height,
          _ = Math.floor(m * p * 1.5),
          f = l._malloc(_),
          g = new Uint8Array(_),
          h = 0;
        try {
          var y,
            C =
              t.readable ||
              (await new MediaStreamTrackProcessor({ track: t.track })
                .readable);
          ae(
            Y ||
              (Y = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " got MediaStreamTrackProcessor readable",
              ])),
            s,
          );
          var b = C.getReader();
          for (
            $e(b, (y = t.track) != null ? y : null),
              ae(
                J ||
                  (J = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " starting capture loop",
                  ])),
                s,
              );
            !_e;
          ) {
            var v = await b.read(),
              S = v.done,
              R = v.value;
            try {
              if (S || !R) {
                De(!0);
                break;
              }
              await d(R);
            } finally {
              R && R.close();
            }
          }
        } finally {
          if ((Pe(), fe)) {
            var L;
            (L = t.track) == null || L.stop();
          }
          l._free(f);
        }
      } catch (e) {
        ie(
          Z ||
            (Z = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " video capture error: ",
              "",
            ])),
          s,
          e,
        );
      } finally {
        try {
          l.exitJsWorkerThread();
        } catch (e) {
          ie(
            ee ||
              (ee = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " exitJsWorkerThread error: ",
                "",
              ])),
            s,
            e,
          );
        }
        ae(
          te ||
            (te = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " exit capture worker thread",
            ])),
          s,
        );
      }
    }
    async function je() {
      var e = "voip: wasm: [AV:stopVideoCaptureInWorker]";
      (ae(ne || (ne = babelHelpers.taggedTemplateLiteralLoose(["", ""])), e),
        De(!0),
        fe && Ke(e),
        (be = 1),
        (ve = {
          actualTrackHeight: null,
          actualTrackWidth: null,
          capturePath: o("WAWebVoipMediaEnums").VideoCapturePath.Unknown,
          isBackCamera: !1,
          isScreenShare: !1,
          maxTouchPoints: 0,
          requestedHeight: Ce,
          requestedWidth: Ce,
          screenAngle: null,
          screenType: null,
          sensorOffset: 0,
          videoHeight: null,
          videoWidth: null,
        }),
        Ee.clear(),
        (Se = 0),
        (Re = null),
        ae(
          re ||
            (re = babelHelpers.taggedTemplateLiteralLoose([
              "",
              " completed successfully",
            ])),
          e,
        ));
    }
    function Ke(e) {
      var t = ye;
      t != null && t.stop();
      var n = he;
      n != null &&
        n.cancel().catch(function (t) {
          ae(
            oe ||
              (oe = babelHelpers.taggedTemplateLiteralLoose([
                "",
                " reader cancel failed: ",
                "",
              ])),
            e,
            String(t),
          );
        });
    }
    ((l.WORKER_LOG = ae),
      (l.WORKER_ERROR = ie),
      (l.CaptureInitState = me),
      (l.WAWebVoipVideoCaptureOffThread = pe),
      (l.updateDeviceOrientationInWorker = Le),
      (l.encodedFrameOrientations = Ee),
      (l.getStopCapture = ke),
      (l.getInterruptCaptureOnStop = Ie),
      (l.updateInterruptCaptureOnStop = Te),
      (l.updateStopCapture = De),
      (l.waitForStopCapture = xe),
      (l.registerActiveCapture = $e),
      (l.clearActiveCapture = Pe),
      (l.getCurrentWorkerOrientation = Ne),
      (l.updateCurrentWorkerOrientation = Me),
      (l.getVideoFrameRotation = Fe),
      (l.getFrameOrientation = Oe),
      (l.registerCaptureAndEncodeFn = Ue),
      (l.deliverVideoFrameToWorker = Ve),
      (l.startVideoCaptureInWorker = ze),
      (l.stopVideoCaptureInWorker = je));
  },
  98,
);
