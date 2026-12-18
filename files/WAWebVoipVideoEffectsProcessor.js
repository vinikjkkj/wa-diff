__d(
  "WAWebVoipVideoEffectsProcessor",
  [
    "WALogger",
    "WAWebVoipBackgroundBlurStrength",
    "WAWebVoipBackgroundImages",
    "WAWebVoipBackgroundPickStats",
    "WAWebVoipBackgroundSegmentationSize",
    "WAWebVoipVideoEffectsAssetsConfig",
    "WAWebVoipVideoEffectsAvailability",
    "WAWebVoipVideoEffectsFrameStats",
    "WAWebVoipVideoEffectsModelCounters",
    "WAWebVoipVideoEffectsModelSizeMemory",
    "WAWebVoipVideoEffectsODS",
    "WAWebVoipVideoEffectsOverloadDetector",
    "WAWebVoipVideoEffectsState",
    "WAWebVoipVideoEffectsWorkerResource",
    "WorkerBundleResource",
    "WorkerMessagePort",
    "err",
    "getErrorSafe",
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
      w = 15e3,
      A = 5e3,
      F = 1e3,
      O = 2 * F,
      B = 5e3,
      W = 3e3,
      q = 15,
      U = 1,
      V = 60,
      H = 1e3,
      G = 5 * 6e4,
      z = 3e4,
      j = 1e3,
      K = 0,
      Q = 2,
      X = 2,
      Y = 45,
      J = 0.1;
    function Z() {
      return new (o("WorkerMessagePort").WorkerMessagePort)(
        o("WorkerBundleResource").createDedicatedWebWorker(
          r("WAWebVoipVideoEffectsWorkerResource"),
        ),
        "WAWebVoipVideoEffectsWorker",
      );
    }
    function ee() {
      var e = r("WAWebVoipVideoEffectsAssetsConfig"),
        t = {
          modelUrl: e.model_url,
          wasmBinaryUrl: e.wasm_binary_url,
          wasmLoaderUrl: e.wasm_loader_url,
        };
      if (t.modelUrl === "" || t.wasmBinaryUrl === "" || t.wasmLoaderUrl === "")
        throw r("err")("missing effects asset urls");
      return t;
    }
    function te() {
      return self.performance.now();
    }
    function ne() {
      var e = o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot(),
        t = e.blur,
        n = e.image;
      return n != null
        ? { kind: "image", id: n }
        : { kind: "blur", strength: t };
    }
    function re() {
      var e = o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot(),
        t = e.blur,
        n = e.image;
      return n != null
        ? Math.max(
            t,
            o("WAWebVoipBackgroundBlurStrength").DEFAULT_BLUR_STRENGTH,
          )
        : t;
    }
    function oe(e, t) {
      return e.kind === "blur"
        ? t.kind === "blur" && t.strength === e.strength
        : t.kind === "image" && t.id === e.id;
    }
    function ae() {
      return (
        o("WAWebVoipVideoEffectsState").isVideoEffectsRequested() &&
        o("WAWebVoipVideoEffectsAvailability").isVideoEffectsAvailable()
      );
    }
    var ie = (function () {
        function t() {
          ((this.$1 = null),
            (this.$2 = null),
            (this.$3 = !1),
            (this.$4 = !1),
            (this.$5 = !1),
            (this.$6 = !1),
            (this.$7 = !1),
            (this.$8 = !1),
            (this.$9 = -1 / 0),
            (this.$10 = -1 / 0),
            (this.$11 = null),
            (this.$12 = null),
            (this.$13 = new Map()),
            (this.$14 = 0),
            (this.$15 = 0),
            (this.$16 = 0),
            (this.$17 = 0),
            (this.$18 = null),
            (this.$19 = 0),
            (this.$20 = null),
            (this.$21 = !1),
            (this.$22 = !1),
            (this.$23 = 0),
            (this.$24 = null),
            (this.$25 = !1),
            (this.$26 = !1),
            (this.$27 = -1 / 0),
            (this.$28 = -1 / 0),
            (this.$29 = !1),
            (this.$30 = !1),
            (this.$31 = null),
            (this.$32 = new (o(
              "WAWebVoipVideoEffectsFrameStats",
            ).WAWebVoipVideoEffectsFrameStats)()),
            (this.$33 = new (o(
              "WAWebVoipVideoEffectsOverloadDetector",
            ).WAWebVoipVideoEffectsOverloadDetector)()));
        }
        var n = t.prototype;
        return (
          (n.shouldProcess = function () {
            var e = this,
              t = te(),
              n = t - this.$9;
            ((this.$9 = t),
              this.$34(n),
              this.$5 ||
                ((this.$5 = !0),
                (this.$4 = ae()),
                o("WAWebVoipVideoEffectsState").subscribeToVideoEffects(
                  function () {
                    return e.$35();
                  },
                ),
                o("WAWebVoipBackgroundImages").subscribeToBackgroundImageReady(
                  function (t) {
                    return e.$36(t);
                  },
                )));
            var r = this.$6;
            return (
              (this.$6 = !0),
              (n >= G || (this.$7 && (n > H || this.$8))) && this.$37(),
              this.$38(),
              r || this.$39(),
              this.$4 ? ((this.$10 = t), this.$3 || this.$18 != null) : !1
            );
          }),
          (n.warmForBackground = function (t) {
            if (
              !(
                !this.$6 ||
                this.$4 ||
                !o(
                  "WAWebVoipVideoEffectsAvailability",
                ).isVideoEffectsAvailable()
              )
            ) {
              if (((this.$10 = te()), this.$2 != null)) {
                this.$2.isPending = t;
                return;
              }
              this.$1 == null &&
                ((this.$2 = { initSent: !1, isPending: t }), this.$40());
            }
          }),
          (n.process = function (n) {
            var t = this;
            if (!this.$4) return Promise.resolve(n);
            if (this.$18 != null && !this.$3)
              return (n.close(), Promise.resolve(null));
            var a = this.$1;
            if (a == null || !this.$3) return Promise.resolve(n);
            if (this.$30)
              return ((this.$30 = !1), n.close(), Promise.resolve(null));
            if (this.$13.size > 0) return (n.close(), Promise.resolve(null));
            var i = this.$14++,
              l = te(),
              u = this.$28;
            return (
              (this.$30 = this.$29 && this.$41()),
              new Promise(function (c) {
                var d = { resolve: c, sentAtMs: l, timeoutId: 0 },
                  m = function (r) {
                    if (t.$13.get(i) === d) {
                      if (!r && te() - l > O) {
                        d.timeoutId = self.setTimeout(function () {
                          return m(!0);
                        }, F);
                        return;
                      }
                      (t.$13.delete(i),
                        c(null),
                        o("WALogger").WARN(
                          e ||
                            (e = babelHelpers.taggedTemplateLiteralLoose([
                              "voip: [effects] frame not processed within ",
                              " ms",
                            ])),
                          F,
                        ),
                        o("WAWebVoipVideoEffectsODS").logVideoEffects(
                          t.$42(l, u),
                        ),
                        t.$43("timeout"));
                    }
                  };
                ((d.timeoutId = self.setTimeout(function () {
                  return m(!1);
                }, F)),
                  t.$13.set(i, d));
                try {
                  a.postMessage({ type: "processFrame", id: i, frame: n }, [n]);
                } catch (e) {
                  (self.clearTimeout(d.timeoutId),
                    t.$13.delete(i),
                    n.close(),
                    c(null),
                    o("WALogger")
                      .ERROR(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [effects] could not send a frame to the worker",
                          ])),
                      )
                      .catching(r("getErrorSafe")(e)),
                    t.$44("failed", "stopped_failed_post_error"));
                }
              })
            );
          }),
          (n.recordCallEnd = function () {
            (this.$45(), this.$5 && ((this.$7 = !0), this.$46()));
          }),
          (n.recordCallStart = function () {
            this.$8 = this.$7;
          }),
          (n.$34 = function (t) {
            if (!(t >= H)) {
              var e = this.$31;
              this.$31 = e == null || t < e ? t : e + J * (t - e);
            }
          }),
          (n.$41 = function () {
            var e = this.$31;
            return e != null && e < Y;
          }),
          (n.$38 = function () {
            !this.$4 && ae() && this.$35();
          }),
          (n.$35 = function () {
            if (
              o("WAWebVoipVideoEffectsState").isVideoEffectsRequested() &&
              o("WAWebVoipVideoEffectsAvailability").isVideoEffectsRuledOut()
            ) {
              o("WAWebVoipVideoEffectsState").stopVideoEffects(
                o("WAWebVoipVideoEffectsAvailability").isVideoEffectsTooSlow()
                  ? "too_slow"
                  : "start_failed",
              );
              return;
            }
            var e = this.$1,
              t = this.$20;
            e != null && t != null && this.$47(e, t);
            var n = ae();
            n !== this.$4 &&
              ((this.$4 = n),
              n ? (this.$10 = te()) : this.$48(),
              this.$49(),
              this.$39());
          }),
          (n.$50 = function () {
            return this.$4 && this.$6;
          }),
          (n.$39 = function () {
            var e = this;
            if ((this.$46(), !this.$50())) {
              (this.$51(),
                o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("off"));
              return;
            }
            if ((this.$52(), this.$3)) {
              o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("on");
              return;
            }
            if (this.$11 == null) {
              var t = this.$18 != null ? A : w;
              this.$11 = self.setTimeout(function () {
                ((e.$11 = null),
                  o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] effects worker not ready within ",
                        " ms",
                      ])),
                    t,
                  ),
                  e.$44("start_timeout"));
              }, t);
            }
            (o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("starting"),
              this.$1 == null && this.$50() && this.$40());
          }),
          (n.$52 = function () {
            var e = this.$2;
            this.$2 = null;
            var t = this.$1;
            if (!(t == null || (e == null ? void 0 : e.initSent) !== !0))
              try {
                this.$53(t);
              } catch (e) {
                (o("WALogger")
                  .WARN(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] could not use the warmed worker",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e)),
                  this.$54());
              }
          }),
          (n.$45 = function () {
            this.$2 != null && this.$54();
          }),
          (n.$40 = function () {
            var e = this;
            o("WAWebVoipVideoEffectsODS").logVideoEffects("worker_start");
            var t;
            try {
              t = Z();
            } catch (e) {
              (o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] could not create the effects worker",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
                this.$44("start_failed"));
              return;
            }
            this.$1 = t;
            var n = te();
            (o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] starting the effects worker",
                ])),
            ),
              t.addMessageListener("ready", function () {
                var n;
                if (e.$1 === t) {
                  var a;
                  try {
                    a = ee();
                  } catch (t) {
                    (o("WALogger")
                      .ERROR(
                        p ||
                          (p = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [effects] effects assets unavailable",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t)),
                      e.$44("start_failed"));
                    return;
                  }
                  var i =
                    (n = o(
                      "WAWebVoipVideoEffectsModelSizeMemory",
                    ).getRememberedModelSize()) != null
                      ? n
                      : void 0;
                  ((e.$26 = i != null), e.$55(t, a, i));
                }
              }),
              t.addMessageListener("initDone", function (r) {
                if (e.$1 === t) {
                  var a = r.canStepDown,
                    i = r.fullSizeMs,
                    l = r.gpu,
                    s = r.initMs,
                    u = r.modelMs,
                    c = r.shortSide,
                    d = o(
                      "WAWebVoipBackgroundSegmentationSize",
                    ).describeModelTime(u, c, i);
                  (o("WALogger").LOG(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] effects worker ready after ",
                        " ms (init ",
                        " ms, model ",
                        "), gpu=",
                        "",
                      ])),
                    Math.round(te() - n),
                    Math.round(s),
                    d,
                    l,
                  ),
                    o("WAWebVoipVideoEffectsODS").logVideoEffects(
                      "worker_ready",
                    ),
                    o("WAWebVoipVideoEffectsModelCounters").countModelSize(c),
                    o("WAWebVoipVideoEffectsModelCounters").countFullSizeWarmUp(
                      i,
                    ),
                    e.$26 &&
                      o("WAWebVoipVideoEffectsODS").logVideoEffects(
                        "model_size_remembered",
                      ),
                    (e.$24 = c != null ? c : null),
                    (e.$25 = a === !0),
                    (e.$18 = null),
                    (e.$19 = 0),
                    (e.$27 = te()),
                    (e.$3 = !0),
                    e.$51(),
                    e.$39());
                }
              }),
              t.addMessageListener("initFailed", function (n) {
                if (e.$1 === t) {
                  var r = n.detail,
                    a = n.fullSizeMs,
                    i = n.reason,
                    l = n.unsupportedCause;
                  (o("WALogger").WARN(
                    f ||
                      (f = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] effects worker init failed (",
                        "): ",
                        "",
                      ])),
                    i,
                    r,
                  ),
                    o("WAWebVoipVideoEffectsModelCounters").countFullSizeWarmUp(
                      a,
                    ),
                    o("WAWebVoipVideoEffectsODS").logVideoEffects(
                      i === "unsupported"
                        ? "worker_init_failed_unsupported"
                        : i === "software_gpu"
                          ? "worker_init_failed_software_gpu"
                          : i === "too_slow"
                            ? "worker_init_failed_too_slow"
                            : i === "error"
                              ? "worker_init_failed_error"
                              : (function () {
                                  throw Error(
                                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                      i,
                                  );
                                })(),
                    ),
                    l != null &&
                      o("WAWebVoipVideoEffectsODS").logVideoEffects(
                        l === "no_api"
                          ? "worker_unsupported_no_api"
                          : l === "no_simd"
                            ? "worker_unsupported_no_simd"
                            : l === "no_webgl2"
                              ? "worker_unsupported_no_webgl2"
                              : (function () {
                                  throw Error(
                                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                      l,
                                  );
                                })(),
                      ),
                    e.$56(i));
                }
              }),
              t.addMessageListener("contextLost", function () {
                e.$1 === t &&
                  (o("WALogger").WARN(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] effects worker lost its WebGL context",
                      ])),
                  ),
                  e.$57());
              }),
              t.addMessageListener("frameProcessed", function (n) {
                var r = n.frame,
                  a = n.id,
                  i = n.pickResult,
                  l = n.processMs,
                  s = n.segmented;
                if (e.$1 !== t) {
                  r.close();
                  return;
                }
                ((e.$15 = 0), e.$58());
                var u = e.$59(a, r);
                if (u != null) {
                  var c = te();
                  (o("WAWebVoipBackgroundPickStats").recordBackgroundPickFrame(
                    i,
                  ),
                    e.$32.recordProcessed(c, {
                      roundTripMs: c - u,
                      segmented: s,
                      workerMs: l,
                    }));
                }
                (e.$49(), s && e.$33.record(l, te()) && e.$60(t));
              }),
              t.addMessageListener("frameFailed", function (n) {
                var r = n.detail,
                  a = n.id;
                e.$1 === t &&
                  (e.$59(a, null),
                  e.$32.recordFailed(te()),
                  e.$49(),
                  e.$15++,
                  e.$15 >= q &&
                    (o("WALogger").WARN(
                      h ||
                        (h = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] ",
                          " frames failed in a row, last: ",
                          "",
                        ])),
                      e.$15,
                      r,
                    ),
                    e.$44("failed", "stopped_failed_frame_errors")));
              }),
              t.addMessageListener("log", function (e) {
                var t = e.level,
                  n = e.message;
                switch (t) {
                  case "log":
                    o("WALogger").LOG(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] ",
                          "",
                        ])),
                      n,
                    );
                    break;
                  case "warn":
                    o("WALogger").WARN(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] ",
                          "",
                        ])),
                      n,
                    );
                    break;
                  case "error":
                    o("WALogger").ERROR(
                      b ||
                        (b = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] ",
                          "",
                        ])),
                      n,
                    );
                    break;
                }
              }),
              t.onError.add(function (n) {
                e.$1 === t &&
                  (o("WALogger")
                    .ERROR(
                      v ||
                        (v = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] effects worker error",
                        ])),
                    )
                    .catching(r("getErrorSafe")(n)),
                  e.$61(
                    "stopped_failed_worker_error",
                    "stopped_start_error_worker_error",
                  ));
              }));
          }),
          (n.$55 = function (t, n, a) {
            var e;
            if (((e = this.$2) == null ? void 0 : e.isPending()) === !1) {
              this.$54();
              return;
            }
            try {
              (t.postMessage({ type: "init", assets: n, maxShortSide: a }),
                this.$2 != null ? (this.$2.initSent = !0) : this.$53(t));
            } catch (e) {
              (o("WALogger")
                .WARN(
                  S ||
                    (S = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] could not initialize the worker",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
                this.$44("start_error", "stopped_start_error_worker_error"));
            }
          }),
          (n.$56 = function (t) {
            var e = this.$2 == null ? this.$62(t) : null;
            if (e == null) {
              this.$44("start_error", "stopped_start_error_init_failed");
              return;
            }
            (this.$48(),
              this.$54(),
              o("WAWebVoipVideoEffectsState").isVideoEffectsRequested()
                ? o("WAWebVoipVideoEffectsState").stopVideoEffects(e)
                : this.$39());
          }),
          (n.$62 = function (t) {
            return t === "too_slow"
              ? (o(
                  "WAWebVoipVideoEffectsAvailability",
                ).markVideoEffectsTooSlow(),
                "too_slow")
              : (t !== "unsupported" && t !== "software_gpu") ||
                  (this.$19++, this.$19 < Q)
                ? null
                : (o("WALogger").WARN(
                    R ||
                      (R = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] the worker refused this computer ",
                        " times with no start that worked in between: effects ruled out for this page",
                      ])),
                    this.$19,
                  ),
                  o(
                    "WAWebVoipVideoEffectsAvailability",
                  ).markVideoEffectsUnableToStart(),
                  "start_failed");
          }),
          (n.$47 = function (t, n) {
            if (!oe(n, ne())) {
              this.$53(t);
              return;
            }
            !this.$22 && !this.$21 && re() !== this.$23 && this.$63(t);
          }),
          (n.$53 = function (t) {
            var e = ne(),
              n = this.$20 == null;
            ((this.$20 = e),
              (this.$22 = !1),
              (e.kind === "blur" || n) && this.$63(t),
              e.kind === "image" && this.$64(t, e));
          }),
          (n.$63 = function (t) {
            var e = re(),
              n = {
                kind: "blur",
                level: o("WAWebVoipBackgroundBlurStrength").getNearestBlurLevel(
                  e,
                ),
                strength: e,
              };
            (t.postMessage({ type: "setEffect", effect: n }),
              (this.$28 = te()),
              (this.$23 = e));
          }),
          (n.$64 = async function (t, n) {
            var e = this,
              a = function () {
                return e.$1 === t && e.$20 === n;
              };
            this.$21 = !0;
            var i,
              l,
              s = "image_load_failed";
            try {
              ((i = await o("WAWebVoipBackgroundImages").getBackgroundImage(
                n.id,
              )),
                (s = "decode_failed"),
                (l = a() ? await ue(i) : []));
            } catch (e) {
              if (!a()) return;
              (o("WAWebVoipBackgroundPickStats").failBackgroundPick(n.id, s),
                (this.$21 = !1),
                o("WAWebVoipBackgroundImages").isBackgroundImageUnusable(n.id)
                  ? (o("WALogger")
                      .WARN(
                        L ||
                          (L = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [effects] background ",
                            " can't be shown, blurring instead",
                          ])),
                        n.id,
                      )
                      .catching(r("getErrorSafe")(e)),
                    o(
                      "WAWebVoipVideoEffectsState",
                    ).blurInsteadOfBackgroundImage())
                  : (o("WALogger")
                      .WARN(
                        E ||
                          (E = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [effects] background ",
                            " didn't load, blurring until it does",
                          ])),
                        n.id,
                      )
                      .catching(r("getErrorSafe")(e)),
                    this.$63(t)));
              return;
            }
            var u = function () {
              for (var e of l) e.close();
            };
            if (!a()) {
              u();
              return;
            }
            this.$21 = !1;
            var c = {
              blur: K,
              columns: i.columns,
              kind: "image",
              pickSequence: o(
                "WAWebVoipBackgroundPickStats",
              ).getBackgroundPickSequence(n.id),
              rows: i.rows,
              tiles: l,
            };
            try {
              t.postMessage({ type: "setEffect", effect: c }, Array.from(l));
            } catch (e) {
              (o("WAWebVoipBackgroundPickStats").failBackgroundPick(
                n.id,
                "post_failed",
              ),
                u(),
                o("WALogger")
                  .ERROR(
                    k ||
                      (k = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] could not send background ",
                        " to the worker",
                      ])),
                    n.id,
                  )
                  .catching(r("getErrorSafe")(e)));
              return;
            }
            ((this.$28 = te()),
              (this.$22 = !0),
              o("WALogger").LOG(
                I ||
                  (I = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] showing background ",
                    "",
                  ])),
                n.id,
              ));
          }),
          (n.$36 = function (t) {
            var e = this.$1,
              n = this.$20;
            e != null &&
              (n == null ? void 0 : n.kind) === "image" &&
              n.id === t &&
              !this.$21 &&
              !this.$22 &&
              this.$64(e, n);
          }),
          (n.$59 = function (t, n) {
            var e = this.$13.get(t);
            return e == null
              ? (n == null || n.close(), null)
              : (this.$13.delete(t),
                self.clearTimeout(e.timeoutId),
                e.resolve(n),
                e.sentAtMs);
          }),
          (n.$49 = function () {
            !this.$4 && this.$13.size === 0 && this.$65(this.$32.take());
          }),
          (n.$65 = function (t) {
            if (t != null) {
              var e = function (t) {
                return t.toFixed(1);
              };
              o("WALogger").LOG(
                T ||
                  (T = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] ",
                    " frames in ",
                    " s, ",
                    " segmented, ",
                    " failed; worker ",
                    " ms avg, ",
                    " ms segmenting, ",
                    " ms max; round trip ",
                    " ms avg, ",
                    " ms max",
                  ])),
                t.frames,
                e(t.spanMs / 1e3),
                t.segmented,
                t.failed,
                e(t.averageWorkerMs),
                e(t.averageSegmentedMs),
                e(t.maxWorkerMs),
                e(t.averageRoundTripMs),
                e(t.maxRoundTripMs),
              );
            }
          }),
          (n.$61 = function (t, n) {
            this.$3 ? this.$44("failed", t) : this.$44("start_error", n);
          }),
          (n.$60 = function (t) {
            var e = this.$24,
              n =
                this.$25 && e != null
                  ? o(
                      "WAWebVoipBackgroundSegmentationSize",
                    ).getNextSmallerSegmentationSize(e)
                  : null;
            if (n != null) {
              ((this.$24 = n), this.$33.reset());
              try {
                t.postMessage({ type: "setModelSize", shortSide: n });
              } catch (t) {
                (o("WALogger")
                  .ERROR(
                    D ||
                      (D = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] could not step model size down",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)),
                  this.$44(
                    "overloaded",
                    o(
                      "WAWebVoipVideoEffectsModelCounters",
                    ).getOverloadedModelSizeDetail(e),
                  ));
                return;
              }
              ((this.$28 = te()),
                o("WALogger").WARN(
                  x ||
                    (x = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] stepping model size down to ",
                      " px after overload",
                    ])),
                  n,
                ),
                o("WAWebVoipVideoEffectsModelCounters").countModelSizeStepDown(
                  n,
                ),
                o("WAWebVoipVideoEffectsModelSizeMemory").rememberModelSize(n));
              return;
            }
            if (!this.$29) {
              this.$66();
              return;
            }
            (o("WALogger").WARN(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] the effects worker can't keep up with the camera",
                ])),
            ),
              this.$44(
                "overloaded",
                o(
                  "WAWebVoipVideoEffectsModelCounters",
                ).getOverloadedModelSizeDetail(e),
              ));
          }),
          (n.$66 = function () {
            ((this.$29 = !0),
              this.$33.reset(
                X *
                  o("WAWebVoipVideoEffectsOverloadDetector")
                    .OVERLOAD_PROCESS_MS,
              ),
              o("WALogger").WARN(
                P ||
                  (P = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] processing every other camera frame after overload at the smallest model size",
                  ])),
              ),
              o("WAWebVoipVideoEffectsODS").logVideoEffects(
                "frame_rate_reduced",
              ));
          }),
          (n.$42 = function (t, n) {
            return document.visibilityState === "hidden"
              ? "frame_timeout_hidden"
              : t - this.$27 <= B
                ? "frame_timeout_after_start"
                : t - n <= W
                  ? "frame_timeout_after_change"
                  : "frame_timeout_steady";
          }),
          (n.$57 = function () {
            this.$3
              ? this.$43("context_lost")
              : this.$44("start_error", "stopped_start_error_context_lost");
          }),
          (n.$58 = function () {
            this.$16 !== 0 &&
              (this.$17++, this.$17 >= V && ((this.$16 = 0), (this.$17 = 0)));
          }),
          (n.$48 = function () {
            ((this.$18 = null), (this.$16 = 0), (this.$17 = 0));
          }),
          (n.$43 = function (t) {
            if (this.$3 && this.$50() && this.$16 < U) {
              (this.$16++,
                (this.$17 = 0),
                o("WAWebVoipVideoEffectsODS").logVideoEffects(
                  t === "context_lost"
                    ? "worker_recovery_context_lost"
                    : "worker_recovery_timeout",
                ),
                o("WALogger").WARN(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] restarting effects worker after ",
                      "",
                    ])),
                  t,
                ),
                this.$54(),
                (this.$18 = t),
                t === "timeout" && (this.$9 = te()),
                this.$39());
              return;
            }
            this.$44("failed", se(t));
          }),
          (n.$44 = function (t, n) {
            var e = this.$50(),
              r = this.$18;
            (this.$48(),
              this.$54(),
              e
                ? r != null && t !== "too_slow" && t !== "start_failed"
                  ? o("WAWebVoipVideoEffectsState").stopVideoEffects("failed", {
                      detail: se(r),
                    })
                  : o("WAWebVoipVideoEffectsState").stopVideoEffects(t, {
                      detail: n,
                    })
                : this.$39());
          }),
          (n.$54 = function () {
            ((this.$2 = null), this.$65(this.$32.take()));
            var e = this.$1;
            ((this.$1 = null),
              (this.$3 = !1),
              (this.$24 = null),
              (this.$25 = !1),
              (this.$26 = !1),
              (this.$27 = -1 / 0),
              (this.$28 = -1 / 0),
              (this.$29 = !1),
              (this.$30 = !1),
              (this.$20 = null),
              (this.$21 = !1),
              (this.$22 = !1),
              (this.$15 = 0),
              this.$33.reset(),
              this.$51());
            var t = Array.from(this.$13.values());
            (this.$13.clear(),
              t.forEach(function (e) {
                var t = e.resolve,
                  n = e.timeoutId;
                (self.clearTimeout(n), t(null));
              }),
              e == null || e.close());
          }),
          (n.$46 = function () {
            var e = this,
              t =
                this.$1 != null ||
                this.$6 ||
                o(
                  "WAWebVoipVideoEffectsState",
                ).hasVideoEffectsChoiceToRestore();
            t && this.$12 == null
              ? (this.$12 = self.setInterval(function () {
                  return e.$67();
                }, j))
              : !t &&
                this.$12 != null &&
                (self.clearInterval(this.$12), (this.$12 = null));
          }),
          (n.$67 = function () {
            var e = te();
            (this.$65(this.$32.takeIfDue(e)),
              this.$6 &&
                this.$13.size === 0 &&
                e - this.$9 > H &&
                ((this.$6 = !1), this.$65(this.$32.take()), this.$39()),
              !this.$6 && (this.$7 || e - this.$9 >= G) && this.$37(),
              this.$1 != null &&
                !this.$50() &&
                this.$68(e) &&
                (o("WALogger").LOG(
                  M ||
                    (M = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] stopping the idle effects worker",
                    ])),
                ),
                o("WAWebVoipVideoEffectsODS").logVideoEffects(
                  "worker_idle_stop",
                ),
                this.$48(),
                this.$54(),
                this.$39()),
              this.$46());
          }),
          (n.$68 = function (t) {
            return (
              (this.$2 != null && (!this.$6 || !this.$2.isPending())) ||
              t - this.$10 > z
            );
          }),
          (n.$37 = function () {
            ((this.$7 = !1),
              (this.$8 = !1),
              o(
                "WAWebVoipVideoEffectsState",
              ).restoreRememberedVideoEffectsChoice());
          }),
          (n.$51 = function () {
            this.$11 != null &&
              (self.clearTimeout(this.$11), (this.$11 = null));
          }),
          t
        );
      })(),
      le = new ie();
    function se(e) {
      return e === "context_lost"
        ? "stopped_failed_context_lost"
        : "stopped_failed_timeout";
    }
    async function ue(e) {
      var t = await Promise.allSettled(
          e.tiles.map(function (e) {
            return createImageBitmap(e);
          }),
        ),
        n = t.flatMap(function (e) {
          return e.status === "fulfilled" ? [e.value] : [];
        });
      for (var o of t)
        if (o.status === "rejected") {
          for (var a of n) a.close();
          throw r("getErrorSafe")(o.reason);
        }
      return n;
    }
    ((l.WAWebVoipVideoEffectsProcessor = ie), (l.videoEffectsProcessor = le));
  },
  98,
);
