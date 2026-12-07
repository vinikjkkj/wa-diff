__d(
  "WAWebVoipVideoCaptureBase",
  [
    "$InternalEnum",
    "WALogger",
    "WAResolvable",
    "WAWebABProps",
    "WAWebNoop",
    "WAWebVoipDynamicVideoCodecGate",
    "WAWebVoipJsWorkerCreation",
    "WAWebVoipSoftwareVideoCodecPreference",
    "WAWebVoipSoftwareVideoCodecRequest",
    "WAWebVoipVideoCaptureCanvas",
    "WAWebVoipVideoCaptureOffThread",
    "WAWebVoipVideoCaptureWebGL",
    "WAWebVoipVideoCaptureWebGPU",
    "cr:27644",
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
      A = n("$InternalEnum").Mirrored([
        "Uninitialized",
        "Initializing",
        "Ready",
        "Error",
      ]),
      F = {
        onDesktopCaptureDataFromJs: o("WAWebVoipSoftwareVideoCodecRequest")
          .SOFTWARE_VIDEO_SOURCE_SCREEN_SHARE,
        onVideoDataFromJs: o("WAWebVoipSoftwareVideoCodecRequest")
          .SOFTWARE_VIDEO_SOURCE_CAMERA,
      },
      O = new WeakMap(),
      B = n("$InternalEnum")({
        DEFAULT: 0,
        CANVAS_CPU: 1,
        CANVAS_WEBGL: 2,
        CANVAS_WEBGPU: 3,
        OFF_THREAD_MSTP: 4,
      });
    async function W() {
      var t = await o(
        "WAWebVoipVideoCaptureWebGPU",
      ).WAWebVoipVideoCaptureWebGPU.isAvailable();
      return t
        ? (o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: Using WebGPU for video capture (default selected)",
              ])),
          ),
          new (o("WAWebVoipVideoCaptureWebGPU").WAWebVoipVideoCaptureWebGPU)())
        : o(
              "WAWebVoipVideoCaptureWebGL",
            ).WAWebVoipVideoCaptureWebGL.isAvailable()
          ? (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: Using WebGL for video capture (default selected)",
                ])),
            ),
            new (o("WAWebVoipVideoCaptureWebGL").WAWebVoipVideoCaptureWebGL)())
          : (o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WebGPU/WebGL unavailable, using Canvas CPU",
                ])),
            ),
            new (o(
              "WAWebVoipVideoCaptureCanvas",
            ).WAWebVoipVideoCaptureCanvas)());
    }
    var q = (function () {
      function e() {
        var e;
        ((this.name = "base"),
          (this.captureInitState = A.Uninitialized),
          (this.captureInitResolvable = null),
          (this.$1 = 0),
          (this.$2 = null),
          (this.$3 = null),
          (this.$4 = null));
        var t = o("WAWebABProps").getABPropConfigValue(
            "web_voip_video_capture_impl",
          ),
          n = (e = B.cast(t)) != null ? e : B.DEFAULT;
        this.captureImplementation =
          n === B.CANVAS_CPU
            ? new (o(
                "WAWebVoipVideoCaptureCanvas",
              ).WAWebVoipVideoCaptureCanvas)()
            : n === B.OFF_THREAD_MSTP
              ? new (o(
                  "WAWebVoipVideoCaptureOffThread",
                ).WAWebVoipVideoCaptureOffThread)(z)
              : n === B.CANVAS_WEBGL
                ? new (o(
                    "WAWebVoipVideoCaptureWebGL",
                  ).WAWebVoipVideoCaptureWebGL)()
                : n === B.CANVAS_WEBGPU
                  ? new (o(
                      "WAWebVoipVideoCaptureWebGPU",
                    ).WAWebVoipVideoCaptureWebGPU)()
                  : W();
      }
      var t = e.prototype;
      return (
        (t.recordStackEncodedInput = function (t) {
          this.$2 = t != null ? t : null;
        }),
        (t.__cleanup = async function () {
          var e = "voip: cleanupVideoCapture (" + this.name + ")";
          o("WALogger").LOG(
            c || (c = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
            e,
          );
          try {
            var t = await this.captureImplementation;
            (await t.stopVideoCapture(),
              (this.captureInitState = A.Uninitialized),
              o("WALogger").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: cleanupCapture completed successfully",
                  ])),
              ));
          } catch (t) {
            o("WALogger").ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " error: ",
                  "",
                ])),
              e,
              t,
            );
          }
        }),
        (t.__startCapture = async function (t) {
          var e,
            n = this,
            a = t.getMediaStream,
            i = t.height,
            l = t.isStopped,
            s = t.maxFps,
            u = t.onEnded,
            c = t.onEndedBeforeGettingStream,
            d = t.onVideoDataFnType,
            m = t.videoFrameProcessor,
            b = t.width,
            v = "voip: wasm: [AV:startCapture (" + this.name + ")]";
          o("WALogger").LOG(
            p || (p = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
            v,
          );
          var S =
              (e = this.$2) != null
                ? e
                : o(
                    "WAWebVoipSoftwareVideoCodecPreference",
                  ).isWebCodecsEncoderEnabledForSource(F[d]),
            R =
              S &&
              o("WAWebABProps").getABPropConfigValue(
                "enable_webcodec_video_encoder_output_watchdog",
              );
          if (
            this.captureInitState !== A.Uninitialized &&
            (o("WALogger").LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " cleaning up existing capture (state=",
                  ")",
                ])),
              v,
              this.captureInitState,
            ),
            await this.__cleanup(),
            (l == null ? void 0 : l()) === !0)
          ) {
            (o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " stop began during cleanup, not acquiring",
                ])),
              v,
            ),
              c == null || c());
            return;
          }
          var L = S ? this.$5() : this.$6(),
            E = new (o("WAResolvable").Resolvable)();
          ((this.captureInitState = A.Initializing),
            (this.captureInitResolvable = E));
          var k = ++this.$1;
          E.promise.catch(r("WAWebNoop"));
          var I = null,
            T = null;
          try {
            var D;
            if (
              (await U(L, v),
              await O.get(this.captureImplementation),
              this.$7(
                l,
                E,
                v,
                "while stopping the replaced implementation, not acquiring",
              ))
            ) {
              c == null || c();
              return;
            }
            if (((I = await a()), I == null)) throw new j();
            if (this.$7(l, E, v, "while acquiring, releasing stream")) return;
            o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " got video media stream",
                ])),
              v,
            );
            var x = this.captureImplementation,
              $ = await x;
            T = x;
            var P = 1e4,
              N = null,
              M = $.startVideoCapture({
                stream: I,
                onVideoDataFnType: d,
                width: b,
                height: i,
                maxFps: s,
                useWebCodecsEncoder: S,
                enableWebCodecsEncoderOutputWatchdog: R,
                videoFrameProcessor: m,
                webCodecsEncoderFault: H(S, d),
                webCodecsEncoderFallback:
                  S &&
                  o(
                    "WAWebVoipDynamicVideoCodecGate",
                  ).isDynamicVideoCodecEnabled(),
              });
            if (
              (M.catch(r("WAWebNoop")),
              await Promise.race([
                M,
                new Promise(function (e, t) {
                  N = self.setTimeout(function () {
                    t(
                      r("err")("startVideoCapture timed out after " + P + "ms"),
                    );
                  }, P);
                }),
              ]).finally(function () {
                N != null && self.clearTimeout(N);
              }),
              (I = null),
              await this.$8(x, E, v))
            ) {
              E.resolve();
              return;
            }
            ((this.captureInitState = A.Ready),
              (D = this.captureInitResolvable) == null || D.resolve(),
              o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " video capture prepared successfully",
                  ])),
                v,
              ));
          } catch (e) {
            await this.$9(e, E, T, v);
          } finally {
            (u == null || u(this.$1 !== k),
              I != null &&
                (o("WALogger").LOG(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: wasm: [AV:startCapture (",
                      ")] safety net: releasing ",
                      " orphaned track(s)",
                    ])),
                  this.name,
                  I.getTracks().length,
                ),
                I.getTracks().forEach(function (e) {
                  (o("WALogger").LOG(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: wasm: [AV:startCapture (",
                        ")] safety net: stopping ",
                        " track (readyState=",
                        ")",
                      ])),
                    n.name,
                    e.kind,
                    e.readyState,
                  ),
                    e.stop());
                })));
          }
        }),
        (t.$8 = async function (t, n, r) {
          return this.captureImplementation !== t
            ? (o("WALogger").LOG(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " a newer start switched the capture implementation, stopping ",
                    "",
                  ])),
                r,
                G(t),
              ),
              await U(t, r),
              !0)
            : this.$10(n)
              ? (o("WALogger").LOG(
                  v ||
                    (v = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " a newer start went back to ",
                      " and owns it",
                    ])),
                  r,
                  G(t),
                ),
                !0)
              : !1;
        }),
        (t.$9 = async function (t, n, r, a) {
          if (
            (t instanceof j
              ? o("WALogger").LOG(
                  S ||
                    (S = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " no media stream acquired",
                    ])),
                  a,
                )
              : o("WALogger")
                  .ERROR(
                    R ||
                      (R = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " error: ",
                        "",
                      ])),
                    a,
                    t,
                  )
                  .sendLogs("voip: wasm: error in startVideoCaptureJSImpl"),
            this.$10(n) || (r != null && this.captureImplementation !== r))
          ) {
            try {
              r != null && (await this.$8(r, n, a));
            } finally {
              n.resolve();
            }
            return;
          }
          this.captureInitState = A.Error;
          try {
            await this.__cleanup();
          } finally {
            n.reject(t);
          }
        }),
        (t.$10 = function (t) {
          var e = this.captureInitResolvable;
          return e != null && e !== t;
        }),
        (t.$7 = function (t, n, r, a) {
          var e = this.captureInitResolvable !== n;
          return !e && (t == null ? void 0 : t()) !== !0
            ? !1
            : (o("WALogger").LOG(
                L ||
                  (L = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " ",
                    " ",
                    "",
                  ])),
                r,
                e ? "superseded by newer capture" : "stop began",
                a,
              ),
              e || (this.captureInitState = A.Uninitialized),
              n.resolve(),
              !0);
        }),
        (t.$5 = function () {
          var e,
            t = this.captureImplementation;
          if (
            t instanceof
            o("WAWebVoipVideoCaptureOffThread").WAWebVoipVideoCaptureOffThread
          )
            return (
              o("WALogger").LOG(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [webcodec-encode] reusing existing OffThread instance",
                  ])),
              ),
              null
            );
          (o("WALogger").LOG(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] capture->OffThread (was ",
                ")",
              ])),
            G(t),
          ),
            (this.$3 = t));
          var n =
            (e = this.$4) != null
              ? e
              : new (o(
                  "WAWebVoipVideoCaptureOffThread",
                ).WAWebVoipVideoCaptureOffThread)(z);
          return ((this.$4 = n), (this.captureImplementation = n), t);
        }),
        (t.$6 = function () {
          var e = this.$3,
            t = this.$4;
          return e == null || t == null || this.captureImplementation !== t
            ? null
            : (o("WALogger").LOG(
                I ||
                  (I = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [webcodec-encode] capture->",
                    " for raw frames",
                  ])),
                G(e),
              ),
              (this.captureImplementation = e),
              t);
        }),
        (t.stopCapture = async function (t) {
          t === void 0 && (t = !1);
          var e = "voip: wasm: [AV:stopCapture (" + this.name + ")]";
          if (
            (o("WALogger").LOG(
              T || (T = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
              e,
            ),
            !t &&
              this.captureInitState === A.Uninitialized &&
              this.captureInitResolvable == null)
          ) {
            o("WALogger").LOG(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " already stopped, skipping",
                ])),
              e,
            );
            return;
          }
          try {
            if (
              !t &&
              this.captureInitState !== A.Ready &&
              this.captureInitState !== A.Error
            ) {
              var n;
              (o("WALogger").WARN(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " invalid initialization. state = ",
                    ". Waiting for init...",
                  ])),
                e,
                this.captureInitState,
              ),
                await ((n = this.captureInitResolvable) == null
                  ? void 0
                  : n.promise),
                o("WALogger").LOG(
                  $ ||
                    ($ = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " init complete. Cleaning up capture",
                    ])),
                  e,
                ));
            }
          } catch (e) {
            if (e instanceof j)
              o("WALogger").LOG(
                P ||
                  (P = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: wasm: [AV:stopCapture (",
                    ")] no stream, cleanup",
                  ])),
                this.name,
              );
            else throw e;
          }
          try {
            (await this.__cleanup(),
              (this.captureInitResolvable = null),
              o("WALogger").LOG(
                N ||
                  (N = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    " completed successfully",
                  ])),
                e,
              ));
          } catch (t) {
            o("WALogger").ERROR(
              M ||
                (M = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " error: ",
                  "",
                ])),
              e,
              t,
            );
          }
        }),
        e
      );
    })();
    async function U(e, t) {
      e != null &&
        (await V(e, async function () {
          try {
            var n = await e;
            await n.stopVideoCapture();
          } catch (e) {
            o("WALogger").WARN(
              w ||
                (w = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  " stopping the replaced capture implementation failed: ",
                  "",
                ])),
              t,
              e,
            );
          }
        }));
    }
    function V(e, t) {
      var n,
        r = ((n = O.get(e)) != null ? n : Promise.resolve())
          .then(t)
          .then(function () {
            O.get(e) === r && O.delete(e);
          });
      return (O.set(e, r), r);
    }
    function H(e, t) {
      if (!e) return null;
      var r =
        n("cr:27644") == null ? void 0 : n("cr:27644").readWebCodecsFaults();
      return t === "onDesktopCaptureDataFromJs"
        ? r == null
          ? void 0
          : r.screenShareEncoder
        : r == null
          ? void 0
          : r.cameraEncoder;
    }
    function G(e) {
      var t, n;
      return e instanceof Promise
        ? "pending-async"
        : (t = e == null || (n = e.constructor) == null ? void 0 : n.name) !=
            null
          ? t
          : "unknown";
    }
    function z() {
      return o("WAWebVoipJsWorkerCreation").readJsWorkerCreateContext(
        "video_capture",
      );
    }
    var j = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(babelHelpers.wrapNativeSuper(Error));
    ((l.CaptureInitState = A), (l.WAWebVoipVideoCaptureBase = q));
  },
  98,
);
