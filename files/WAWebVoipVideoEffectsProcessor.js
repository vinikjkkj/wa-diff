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
      N = 15e3,
      M = 5e3,
      w = 1e3,
      A = 2 * w,
      F = 5e3,
      O = 3e3,
      B = 15,
      W = 1,
      q = 60,
      U = 1e3,
      V = 5 * 6e4,
      H = 3e4,
      G = 1e3,
      z = 0,
      j = 2,
      K = 2,
      Q = 45,
      X = 0.1;
    function Y() {
      return new (o("WorkerMessagePort").WorkerMessagePort)(
        o("WorkerBundleResource").createDedicatedWebWorker(
          r("WAWebVoipVideoEffectsWorkerResource"),
        ),
        "WAWebVoipVideoEffectsWorker",
      );
    }
    function J() {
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
    function Z() {
      return self.performance.now();
    }
    function ee() {
      var e = o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot(),
        t = e.blur,
        n = e.image;
      return n != null
        ? { kind: "image", id: n }
        : { kind: "blur", strength: t };
    }
    function te() {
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
    function ne(e, t) {
      return e.kind === "blur"
        ? t.kind === "blur" && t.strength === e.strength
        : t.kind === "image" && t.id === e.id;
    }
    function re() {
      return (
        o("WAWebVoipVideoEffectsState").isVideoEffectsRequested() &&
        o("WAWebVoipVideoEffectsAvailability").isVideoEffectsAvailable()
      );
    }
    var oe = (function () {
        function t() {
          ((this.$1 = null),
            (this.$2 = !1),
            (this.$3 = !1),
            (this.$4 = !1),
            (this.$5 = !1),
            (this.$6 = !1),
            (this.$7 = !1),
            (this.$8 = -1 / 0),
            (this.$9 = -1 / 0),
            (this.$10 = null),
            (this.$11 = null),
            (this.$12 = new Map()),
            (this.$13 = 0),
            (this.$14 = 0),
            (this.$15 = 0),
            (this.$16 = 0),
            (this.$17 = null),
            (this.$18 = 0),
            (this.$19 = null),
            (this.$20 = !1),
            (this.$21 = !1),
            (this.$22 = 0),
            (this.$23 = null),
            (this.$24 = !1),
            (this.$25 = !1),
            (this.$26 = -1 / 0),
            (this.$27 = -1 / 0),
            (this.$28 = !1),
            (this.$29 = !1),
            (this.$30 = null),
            (this.$31 = new (o(
              "WAWebVoipVideoEffectsFrameStats",
            ).WAWebVoipVideoEffectsFrameStats)()),
            (this.$32 = new (o(
              "WAWebVoipVideoEffectsOverloadDetector",
            ).WAWebVoipVideoEffectsOverloadDetector)()));
        }
        var n = t.prototype;
        return (
          (n.shouldProcess = function () {
            var e = this,
              t = Z(),
              n = t - this.$8;
            ((this.$8 = t),
              this.$33(n),
              this.$4 ||
                ((this.$4 = !0),
                (this.$3 = re()),
                o("WAWebVoipVideoEffectsState").subscribeToVideoEffects(
                  function () {
                    return e.$34();
                  },
                ),
                o("WAWebVoipBackgroundImages").subscribeToBackgroundImageReady(
                  function (t) {
                    return e.$35(t);
                  },
                )));
            var r = this.$5;
            return (
              (this.$5 = !0),
              (n >= V || (this.$6 && (n > U || this.$7))) && this.$36(),
              this.$37(),
              r || this.$38(),
              this.$3 ? ((this.$9 = t), this.$2 || this.$17 != null) : !1
            );
          }),
          (n.process = function (n) {
            var t = this;
            if (!this.$3) return Promise.resolve(n);
            if (this.$17 != null && !this.$2)
              return (n.close(), Promise.resolve(null));
            var a = this.$1;
            if (a == null || !this.$2) return Promise.resolve(n);
            if (this.$29)
              return ((this.$29 = !1), n.close(), Promise.resolve(null));
            if (this.$12.size > 0) return (n.close(), Promise.resolve(null));
            var i = this.$13++,
              l = Z(),
              u = this.$27;
            return (
              (this.$29 = this.$28 && this.$39()),
              new Promise(function (c) {
                var d = { resolve: c, sentAtMs: l, timeoutId: 0 },
                  m = function (r) {
                    if (t.$12.get(i) === d) {
                      if (!r && Z() - l > A) {
                        d.timeoutId = self.setTimeout(function () {
                          return m(!0);
                        }, w);
                        return;
                      }
                      (t.$12.delete(i),
                        c(null),
                        o("WALogger").WARN(
                          e ||
                            (e = babelHelpers.taggedTemplateLiteralLoose([
                              "voip: [effects] frame not processed within ",
                              " ms",
                            ])),
                          w,
                        ),
                        o("WAWebVoipVideoEffectsODS").logVideoEffects(
                          t.$40(l, u),
                        ),
                        t.$41("timeout"));
                    }
                  };
                ((d.timeoutId = self.setTimeout(function () {
                  return m(!1);
                }, w)),
                  t.$12.set(i, d));
                try {
                  a.postMessage({ type: "processFrame", id: i, frame: n }, [n]);
                } catch (e) {
                  (self.clearTimeout(d.timeoutId),
                    t.$12.delete(i),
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
                    t.$42("failed", "stopped_failed_post_error"));
                }
              })
            );
          }),
          (n.recordCallEnd = function () {
            this.$4 && ((this.$6 = !0), this.$43());
          }),
          (n.recordCallStart = function () {
            this.$7 = this.$6;
          }),
          (n.$33 = function (t) {
            if (!(t >= U)) {
              var e = this.$30;
              this.$30 = e == null || t < e ? t : e + X * (t - e);
            }
          }),
          (n.$39 = function () {
            var e = this.$30;
            return e != null && e < Q;
          }),
          (n.$37 = function () {
            !this.$3 && re() && this.$34();
          }),
          (n.$34 = function () {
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
              t = this.$19;
            e != null && t != null && this.$44(e, t);
            var n = re();
            n !== this.$3 &&
              ((this.$3 = n),
              n ? (this.$9 = Z()) : this.$45(),
              this.$46(),
              this.$38());
          }),
          (n.$47 = function () {
            return this.$3 && this.$5;
          }),
          (n.$38 = function () {
            var e = this;
            if ((this.$43(), !this.$47())) {
              (this.$48(),
                o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("off"));
              return;
            }
            if (this.$2) {
              o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("on");
              return;
            }
            if (this.$10 == null) {
              var t = this.$17 != null ? M : N;
              this.$10 = self.setTimeout(function () {
                ((e.$10 = null),
                  o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] effects worker not ready within ",
                        " ms",
                      ])),
                    t,
                  ),
                  e.$42("start_timeout"));
              }, t);
            }
            (o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("starting"),
              this.$1 == null && this.$47() && this.$49());
          }),
          (n.$49 = function () {
            var e = this;
            o("WAWebVoipVideoEffectsODS").logVideoEffects("worker_start");
            var t;
            try {
              t = Y();
            } catch (e) {
              (o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] could not create the effects worker",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
                this.$42("start_failed"));
              return;
            }
            this.$1 = t;
            var n = Z();
            (o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] starting the effects worker",
                ])),
            ),
              t.addMessageListener("ready", function () {
                var n;
                if (e.$1 === t) {
                  var a;
                  try {
                    a = J();
                  } catch (t) {
                    (o("WALogger")
                      .ERROR(
                        m ||
                          (m = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [effects] effects assets unavailable",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t)),
                      e.$42("start_failed"));
                    return;
                  }
                  var i =
                    (n = o(
                      "WAWebVoipVideoEffectsModelSizeMemory",
                    ).getRememberedModelSize()) != null
                      ? n
                      : void 0;
                  ((e.$25 = i != null),
                    t.postMessage({ type: "init", assets: a, maxShortSide: i }),
                    e.$50(t));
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
                    p ||
                      (p = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] effects worker ready after ",
                        " ms (init ",
                        " ms, model ",
                        "), gpu=",
                        "",
                      ])),
                    Math.round(Z() - n),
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
                    e.$25 &&
                      o("WAWebVoipVideoEffectsODS").logVideoEffects(
                        "model_size_remembered",
                      ),
                    (e.$23 = c != null ? c : null),
                    (e.$24 = a === !0),
                    (e.$17 = null),
                    (e.$18 = 0),
                    (e.$26 = Z()),
                    (e.$2 = !0),
                    e.$48(),
                    e.$38());
                }
              }),
              t.addMessageListener("initFailed", function (n) {
                if (e.$1 === t) {
                  var r = n.detail,
                    a = n.fullSizeMs,
                    i = n.reason,
                    l = n.unsupportedCause;
                  (o("WALogger").WARN(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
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
                      ));
                  var s = e.$51(i);
                  if (s == null) {
                    e.$42("start_error", "stopped_start_error_init_failed");
                    return;
                  }
                  (e.$45(),
                    e.$52(),
                    o("WAWebVoipVideoEffectsState").isVideoEffectsRequested()
                      ? o("WAWebVoipVideoEffectsState").stopVideoEffects(s)
                      : e.$38());
                }
              }),
              t.addMessageListener("contextLost", function () {
                e.$1 === t &&
                  (o("WALogger").WARN(
                    f ||
                      (f = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] effects worker lost its WebGL context",
                      ])),
                  ),
                  e.$53());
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
                ((e.$14 = 0), e.$54());
                var u = e.$55(a, r);
                if (u != null) {
                  var c = Z();
                  (o("WAWebVoipBackgroundPickStats").recordBackgroundPickFrame(
                    i,
                  ),
                    e.$31.recordProcessed(c, {
                      roundTripMs: c - u,
                      segmented: s,
                      workerMs: l,
                    }));
                }
                (e.$46(), s && e.$32.record(l, Z()) && e.$56(t));
              }),
              t.addMessageListener("frameFailed", function (n) {
                var r = n.detail,
                  a = n.id;
                e.$1 === t &&
                  (e.$55(a, null),
                  e.$31.recordFailed(Z()),
                  e.$46(),
                  e.$14++,
                  e.$14 >= B &&
                    (o("WALogger").WARN(
                      g ||
                        (g = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] ",
                          " frames failed in a row, last: ",
                          "",
                        ])),
                      e.$14,
                      r,
                    ),
                    e.$42("failed", "stopped_failed_frame_errors")));
              }),
              t.addMessageListener("log", function (e) {
                var t = e.level,
                  n = e.message;
                switch (t) {
                  case "log":
                    o("WALogger").LOG(
                      h ||
                        (h = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] ",
                          "",
                        ])),
                      n,
                    );
                    break;
                  case "warn":
                    o("WALogger").WARN(
                      y ||
                        (y = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] ",
                          "",
                        ])),
                      n,
                    );
                    break;
                  case "error":
                    o("WALogger").ERROR(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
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
                      b ||
                        (b = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] effects worker error",
                        ])),
                    )
                    .catching(r("getErrorSafe")(n)),
                  e.$57(
                    "stopped_failed_worker_error",
                    "stopped_start_error_worker_error",
                  ));
              }));
          }),
          (n.$51 = function (t) {
            return t === "too_slow"
              ? (o(
                  "WAWebVoipVideoEffectsAvailability",
                ).markVideoEffectsTooSlow(),
                "too_slow")
              : (t !== "unsupported" && t !== "software_gpu") ||
                  (this.$18++, this.$18 < j)
                ? null
                : (o("WALogger").WARN(
                    v ||
                      (v = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] the worker refused this computer ",
                        " times with no start that worked in between: effects ruled out for this page",
                      ])),
                    this.$18,
                  ),
                  o(
                    "WAWebVoipVideoEffectsAvailability",
                  ).markVideoEffectsUnableToStart(),
                  "start_failed");
          }),
          (n.$44 = function (t, n) {
            if (!ne(n, ee())) {
              this.$50(t);
              return;
            }
            !this.$21 && !this.$20 && te() !== this.$22 && this.$58(t);
          }),
          (n.$50 = function (t) {
            var e = ee(),
              n = this.$19 == null;
            ((this.$19 = e),
              (this.$21 = !1),
              (e.kind === "blur" || n) && this.$58(t),
              e.kind === "image" && this.$59(t, e));
          }),
          (n.$58 = function (t) {
            var e = te(),
              n = {
                kind: "blur",
                level: o("WAWebVoipBackgroundBlurStrength").getNearestBlurLevel(
                  e,
                ),
                strength: e,
              };
            (t.postMessage({ type: "setEffect", effect: n }),
              (this.$27 = Z()),
              (this.$22 = e));
          }),
          (n.$59 = async function (t, n) {
            var e = this,
              a = function () {
                return e.$1 === t && e.$19 === n;
              };
            this.$20 = !0;
            var i,
              l,
              s = "image_load_failed";
            try {
              ((i = await o("WAWebVoipBackgroundImages").getBackgroundImage(
                n.id,
              )),
                (s = "decode_failed"),
                (l = a() ? await le(i) : []));
            } catch (e) {
              if (!a()) return;
              (o("WAWebVoipBackgroundPickStats").failBackgroundPick(n.id, s),
                (this.$20 = !1),
                o("WAWebVoipBackgroundImages").isBackgroundImageUnusable(n.id)
                  ? (o("WALogger")
                      .WARN(
                        S ||
                          (S = babelHelpers.taggedTemplateLiteralLoose([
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
                        R ||
                          (R = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [effects] background ",
                            " didn't load, blurring until it does",
                          ])),
                        n.id,
                      )
                      .catching(r("getErrorSafe")(e)),
                    this.$58(t)));
              return;
            }
            var u = function () {
              for (var e of l) e.close();
            };
            if (!a()) {
              u();
              return;
            }
            this.$20 = !1;
            var c = {
              blur: z,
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
                    L ||
                      (L = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] could not send background ",
                        " to the worker",
                      ])),
                    n.id,
                  )
                  .catching(r("getErrorSafe")(e)));
              return;
            }
            ((this.$27 = Z()),
              (this.$21 = !0),
              o("WALogger").LOG(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] showing background ",
                    "",
                  ])),
                n.id,
              ));
          }),
          (n.$35 = function (t) {
            var e = this.$1,
              n = this.$19;
            e != null &&
              (n == null ? void 0 : n.kind) === "image" &&
              n.id === t &&
              !this.$20 &&
              !this.$21 &&
              this.$59(e, n);
          }),
          (n.$55 = function (t, n) {
            var e = this.$12.get(t);
            return e == null
              ? (n == null || n.close(), null)
              : (this.$12.delete(t),
                self.clearTimeout(e.timeoutId),
                e.resolve(n),
                e.sentAtMs);
          }),
          (n.$46 = function () {
            !this.$3 && this.$12.size === 0 && this.$60(this.$31.take());
          }),
          (n.$60 = function (t) {
            if (t != null) {
              var e = function (t) {
                return t.toFixed(1);
              };
              o("WALogger").LOG(
                k ||
                  (k = babelHelpers.taggedTemplateLiteralLoose([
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
          (n.$57 = function (t, n) {
            this.$2 ? this.$42("failed", t) : this.$42("start_error", n);
          }),
          (n.$56 = function (t) {
            var e = this.$23,
              n =
                this.$24 && e != null
                  ? o(
                      "WAWebVoipBackgroundSegmentationSize",
                    ).getNextSmallerSegmentationSize(e)
                  : null;
            if (n != null) {
              ((this.$23 = n), this.$32.reset());
              try {
                t.postMessage({ type: "setModelSize", shortSide: n });
              } catch (t) {
                (o("WALogger")
                  .ERROR(
                    I ||
                      (I = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [effects] could not step model size down",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)),
                  this.$42(
                    "overloaded",
                    o(
                      "WAWebVoipVideoEffectsModelCounters",
                    ).getOverloadedModelSizeDetail(e),
                  ));
                return;
              }
              ((this.$27 = Z()),
                o("WALogger").WARN(
                  T ||
                    (T = babelHelpers.taggedTemplateLiteralLoose([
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
            if (!this.$28) {
              this.$61();
              return;
            }
            (o("WALogger").WARN(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] the effects worker can't keep up with the camera",
                ])),
            ),
              this.$42(
                "overloaded",
                o(
                  "WAWebVoipVideoEffectsModelCounters",
                ).getOverloadedModelSizeDetail(e),
              ));
          }),
          (n.$61 = function () {
            ((this.$28 = !0),
              this.$32.reset(
                K *
                  o("WAWebVoipVideoEffectsOverloadDetector")
                    .OVERLOAD_PROCESS_MS,
              ),
              o("WALogger").WARN(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] processing every other camera frame after overload at the smallest model size",
                  ])),
              ),
              o("WAWebVoipVideoEffectsODS").logVideoEffects(
                "frame_rate_reduced",
              ));
          }),
          (n.$40 = function (t, n) {
            return document.visibilityState === "hidden"
              ? "frame_timeout_hidden"
              : t - this.$26 <= F
                ? "frame_timeout_after_start"
                : t - n <= O
                  ? "frame_timeout_after_change"
                  : "frame_timeout_steady";
          }),
          (n.$53 = function () {
            this.$2
              ? this.$41("context_lost")
              : this.$42("start_error", "stopped_start_error_context_lost");
          }),
          (n.$54 = function () {
            this.$15 !== 0 &&
              (this.$16++, this.$16 >= q && ((this.$15 = 0), (this.$16 = 0)));
          }),
          (n.$45 = function () {
            ((this.$17 = null), (this.$15 = 0), (this.$16 = 0));
          }),
          (n.$41 = function (t) {
            if (this.$2 && this.$47() && this.$15 < W) {
              (this.$15++,
                (this.$16 = 0),
                o("WAWebVoipVideoEffectsODS").logVideoEffects(
                  t === "context_lost"
                    ? "worker_recovery_context_lost"
                    : "worker_recovery_timeout",
                ),
                o("WALogger").WARN(
                  $ ||
                    ($ = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] restarting effects worker after ",
                      "",
                    ])),
                  t,
                ),
                this.$52(),
                (this.$17 = t),
                t === "timeout" && (this.$8 = Z()),
                this.$38());
              return;
            }
            this.$42("failed", ie(t));
          }),
          (n.$42 = function (t, n) {
            var e = this.$47(),
              r = this.$17;
            (this.$45(),
              this.$52(),
              e
                ? r != null && t !== "too_slow" && t !== "start_failed"
                  ? o("WAWebVoipVideoEffectsState").stopVideoEffects("failed", {
                      detail: ie(r),
                    })
                  : o("WAWebVoipVideoEffectsState").stopVideoEffects(t, {
                      detail: n,
                    })
                : this.$38());
          }),
          (n.$52 = function () {
            this.$60(this.$31.take());
            var e = this.$1;
            ((this.$1 = null),
              (this.$2 = !1),
              (this.$23 = null),
              (this.$24 = !1),
              (this.$25 = !1),
              (this.$26 = -1 / 0),
              (this.$27 = -1 / 0),
              (this.$28 = !1),
              (this.$29 = !1),
              (this.$19 = null),
              (this.$20 = !1),
              (this.$21 = !1),
              (this.$14 = 0),
              this.$32.reset(),
              this.$48());
            var t = Array.from(this.$12.values());
            (this.$12.clear(),
              t.forEach(function (e) {
                var t = e.resolve,
                  n = e.timeoutId;
                (self.clearTimeout(n), t(null));
              }),
              e == null || e.close());
          }),
          (n.$43 = function () {
            var e = this,
              t =
                this.$1 != null ||
                this.$5 ||
                o(
                  "WAWebVoipVideoEffectsState",
                ).hasVideoEffectsChoiceToRestore();
            t && this.$11 == null
              ? (this.$11 = self.setInterval(function () {
                  return e.$62();
                }, G))
              : !t &&
                this.$11 != null &&
                (self.clearInterval(this.$11), (this.$11 = null));
          }),
          (n.$62 = function () {
            var e = Z();
            (this.$60(this.$31.takeIfDue(e)),
              this.$5 &&
                this.$12.size === 0 &&
                e - this.$8 > U &&
                ((this.$5 = !1), this.$60(this.$31.take()), this.$38()),
              !this.$5 && (this.$6 || e - this.$8 >= V) && this.$36(),
              this.$1 != null &&
                !this.$47() &&
                e - this.$9 > H &&
                (o("WALogger").LOG(
                  P ||
                    (P = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] stopping the idle effects worker",
                    ])),
                ),
                o("WAWebVoipVideoEffectsODS").logVideoEffects(
                  "worker_idle_stop",
                ),
                this.$45(),
                this.$52(),
                this.$38()),
              this.$43());
          }),
          (n.$36 = function () {
            ((this.$6 = !1),
              (this.$7 = !1),
              o(
                "WAWebVoipVideoEffectsState",
              ).restoreRememberedVideoEffectsChoice());
          }),
          (n.$48 = function () {
            this.$10 != null &&
              (self.clearTimeout(this.$10), (this.$10 = null));
          }),
          t
        );
      })(),
      ae = new oe();
    function ie(e) {
      return e === "context_lost"
        ? "stopped_failed_context_lost"
        : "stopped_failed_timeout";
    }
    async function le(e) {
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
    ((l.WAWebVoipVideoEffectsProcessor = oe), (l.videoEffectsProcessor = ae));
  },
  98,
);
