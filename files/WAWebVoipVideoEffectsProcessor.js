__d(
  "WAWebVoipVideoEffectsProcessor",
  [
    "WALogger",
    "WAWebVoipBackgroundBlurStrength",
    "WAWebVoipBackgroundImages",
    "WAWebVoipBackgroundSegmentationSize",
    "WAWebVoipVideoEffectsAssetsConfig",
    "WAWebVoipVideoEffectsAvailability",
    "WAWebVoipVideoEffectsFrameStats",
    "WAWebVoipVideoEffectsModelCounters",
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
      P = 15e3,
      N = 5e3,
      M = 1e3,
      w = 2 * M,
      A = 15,
      F = 1,
      O = 60,
      B = 1e3,
      W = 5 * 6e4,
      q = 3e4,
      U = 1e3,
      V = 0,
      H = 2;
    function G() {
      return new (o("WorkerMessagePort").WorkerMessagePort)(
        o("WorkerBundleResource").createDedicatedWebWorker(
          r("WAWebVoipVideoEffectsWorkerResource"),
        ),
        "WAWebVoipVideoEffectsWorker",
      );
    }
    function z() {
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
    function j() {
      return self.performance.now();
    }
    function K() {
      var e = o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot(),
        t = e.blur,
        n = e.image;
      return n != null
        ? { kind: "image", id: n }
        : { kind: "blur", strength: t };
    }
    function Q() {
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
    function X(e, t) {
      return e.kind === "blur"
        ? t.kind === "blur" && t.strength === e.strength
        : t.kind === "image" && t.id === e.id;
    }
    function Y() {
      return (
        o("WAWebVoipVideoEffectsState").isVideoEffectsRequested() &&
        o("WAWebVoipVideoEffectsAvailability").isVideoEffectsAvailable()
      );
    }
    var J = (function () {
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
            (this.$25 = new (o(
              "WAWebVoipVideoEffectsFrameStats",
            ).WAWebVoipVideoEffectsFrameStats)()),
            (this.$26 = new (o(
              "WAWebVoipVideoEffectsOverloadDetector",
            ).WAWebVoipVideoEffectsOverloadDetector)()));
        }
        var n = t.prototype;
        return (
          (n.shouldProcess = function () {
            var e = this,
              t = j(),
              n = t - this.$8;
            ((this.$8 = t),
              this.$4 ||
                ((this.$4 = !0),
                (this.$3 = Y()),
                o("WAWebVoipVideoEffectsState").subscribeToVideoEffects(
                  function () {
                    return e.$27();
                  },
                ),
                o("WAWebVoipBackgroundImages").subscribeToBackgroundImageReady(
                  function (t) {
                    return e.$28(t);
                  },
                )));
            var r = this.$5;
            return (
              (this.$5 = !0),
              (n >= W || (this.$6 && (n > B || this.$7))) && this.$29(),
              this.$30(),
              r || this.$31(),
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
            if (this.$12.size > 0) return (n.close(), Promise.resolve(null));
            var i = this.$13++,
              l = j();
            return new Promise(function (u) {
              var c = { resolve: u, sentAtMs: l, timeoutId: 0 },
                d = function (r) {
                  if (t.$12.get(i) === c) {
                    if (!r && j() - l > w) {
                      c.timeoutId = self.setTimeout(function () {
                        return d(!0);
                      }, M);
                      return;
                    }
                    (t.$12.delete(i),
                      u(null),
                      o("WALogger").WARN(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [effects] frame not processed within ",
                            " ms",
                          ])),
                        M,
                      ),
                      t.$32("timeout"));
                  }
                };
              ((c.timeoutId = self.setTimeout(function () {
                return d(!1);
              }, M)),
                t.$12.set(i, c));
              try {
                a.postMessage({ type: "processFrame", id: i, frame: n }, [n]);
              } catch (e) {
                (self.clearTimeout(c.timeoutId),
                  t.$12.delete(i),
                  n.close(),
                  u(null),
                  o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [effects] could not send a frame to the worker",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e)),
                  t.$33("failed", "stopped_failed_post_error"));
              }
            });
          }),
          (n.recordCallEnd = function () {
            this.$4 && ((this.$6 = !0), this.$34());
          }),
          (n.recordCallStart = function () {
            this.$7 = this.$6;
          }),
          (n.$30 = function () {
            !this.$3 && Y() && this.$27();
          }),
          (n.$27 = function () {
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
            e != null && t != null && this.$35(e, t);
            var n = Y();
            n !== this.$3 &&
              ((this.$3 = n),
              n ? (this.$9 = j()) : this.$36(),
              this.$37(),
              this.$31());
          }),
          (n.$38 = function () {
            return this.$3 && this.$5;
          }),
          (n.$31 = function () {
            var e = this;
            if ((this.$34(), !this.$38())) {
              (this.$39(),
                o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("off"));
              return;
            }
            if (this.$2) {
              o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("on");
              return;
            }
            if (this.$10 == null) {
              var t = this.$17 != null ? N : P;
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
                  e.$33("start_timeout"));
              }, t);
            }
            (o("WAWebVoipVideoEffectsState").setVideoEffectsStatus("starting"),
              this.$1 == null && this.$38() && this.$40());
          }),
          (n.$40 = function () {
            var e = this;
            o("WAWebVoipVideoEffectsODS").logVideoEffects("worker_start");
            var t;
            try {
              t = G();
            } catch (e) {
              (o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] could not create the effects worker",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
                this.$33("start_failed"));
              return;
            }
            this.$1 = t;
            var n = j();
            (o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] starting the effects worker",
                ])),
            ),
              t.addMessageListener("ready", function () {
                if (e.$1 === t) {
                  var n;
                  try {
                    n = z();
                  } catch (t) {
                    (o("WALogger")
                      .ERROR(
                        m ||
                          (m = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [effects] effects assets unavailable",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t)),
                      e.$33("start_failed"));
                    return;
                  }
                  (t.postMessage({ type: "init", assets: n }), e.$41(t));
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
                    Math.round(j() - n),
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
                    (e.$23 = c != null ? c : null),
                    (e.$24 = a === !0),
                    (e.$17 = null),
                    (e.$18 = 0),
                    (e.$2 = !0),
                    e.$39(),
                    e.$31());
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
                  var s = e.$42(i);
                  if (s == null) {
                    e.$33("start_error", "stopped_start_error_init_failed");
                    return;
                  }
                  (e.$36(),
                    e.$43(),
                    o("WAWebVoipVideoEffectsState").isVideoEffectsRequested()
                      ? o("WAWebVoipVideoEffectsState").stopVideoEffects(s)
                      : e.$31());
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
                  e.$44());
              }),
              t.addMessageListener("frameProcessed", function (n) {
                var r = n.frame,
                  o = n.id,
                  a = n.processMs,
                  i = n.segmented;
                if (e.$1 !== t) {
                  r.close();
                  return;
                }
                ((e.$14 = 0), e.$45());
                var l = e.$46(o, r);
                if (l != null) {
                  var s = j();
                  e.$25.recordProcessed(s, {
                    roundTripMs: s - l,
                    segmented: i,
                    workerMs: a,
                  });
                }
                (e.$37(), i && e.$26.record(a, j()) && e.$47(t));
              }),
              t.addMessageListener("frameFailed", function (n) {
                var r = n.detail,
                  a = n.id;
                e.$1 === t &&
                  (e.$46(a, null),
                  e.$25.recordFailed(j()),
                  e.$37(),
                  e.$14++,
                  e.$14 >= A &&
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
                    e.$33("failed", "stopped_failed_frame_errors")));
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
                  e.$48(
                    "stopped_failed_worker_error",
                    "stopped_start_error_worker_error",
                  ));
              }));
          }),
          (n.$42 = function (t) {
            return t === "too_slow"
              ? (o(
                  "WAWebVoipVideoEffectsAvailability",
                ).markVideoEffectsTooSlow(),
                "too_slow")
              : (t !== "unsupported" && t !== "software_gpu") ||
                  (this.$18++, this.$18 < H)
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
          (n.$35 = function (t, n) {
            if (!X(n, K())) {
              this.$41(t);
              return;
            }
            !this.$21 && !this.$20 && Q() !== this.$22 && this.$49(t);
          }),
          (n.$41 = function (t) {
            var e = K(),
              n = this.$19 == null;
            ((this.$19 = e),
              (this.$21 = !1),
              (e.kind === "blur" || n) && this.$49(t),
              e.kind === "image" && this.$50(t, e));
          }),
          (n.$49 = function (t) {
            var e = Q(),
              n = {
                kind: "blur",
                level: o("WAWebVoipBackgroundBlurStrength").getNearestBlurLevel(
                  e,
                ),
                strength: e,
              };
            (t.postMessage({ type: "setEffect", effect: n }), (this.$22 = e));
          }),
          (n.$50 = async function (t, n) {
            var e = this,
              a = function () {
                return e.$1 === t && e.$19 === n;
              };
            this.$20 = !0;
            var i, l;
            try {
              ((i = await o("WAWebVoipBackgroundImages").getBackgroundImage(
                n.id,
              )),
                (l = a() ? await te(i) : []));
            } catch (e) {
              if (!a()) return;
              ((this.$20 = !1),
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
                    this.$49(t)));
              return;
            }
            var s = function () {
              for (var e of l) e.close();
            };
            if (!a()) {
              s();
              return;
            }
            this.$20 = !1;
            var u = {
              blur: V,
              columns: i.columns,
              kind: "image",
              rows: i.rows,
              tiles: l,
            };
            try {
              t.postMessage({ type: "setEffect", effect: u }, Array.from(l));
            } catch (e) {
              (s(),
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
            ((this.$21 = !0),
              o("WALogger").LOG(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] showing background ",
                    "",
                  ])),
                n.id,
              ));
          }),
          (n.$28 = function (t) {
            var e = this.$1,
              n = this.$19;
            e != null &&
              (n == null ? void 0 : n.kind) === "image" &&
              n.id === t &&
              !this.$20 &&
              !this.$21 &&
              this.$50(e, n);
          }),
          (n.$46 = function (t, n) {
            var e = this.$12.get(t);
            return e == null
              ? (n == null || n.close(), null)
              : (this.$12.delete(t),
                self.clearTimeout(e.timeoutId),
                e.resolve(n),
                e.sentAtMs);
          }),
          (n.$37 = function () {
            !this.$3 && this.$12.size === 0 && this.$51(this.$25.take());
          }),
          (n.$51 = function (t) {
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
          (n.$48 = function (t, n) {
            this.$2 ? this.$33("failed", t) : this.$33("start_error", n);
          }),
          (n.$47 = function (t) {
            var e = this.$23,
              n =
                this.$24 && e != null
                  ? o(
                      "WAWebVoipBackgroundSegmentationSize",
                    ).getNextSmallerSegmentationSize(e)
                  : null;
            if (n != null) {
              ((this.$23 = n), this.$26.reset());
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
                  this.$33(
                    "overloaded",
                    o(
                      "WAWebVoipVideoEffectsModelCounters",
                    ).getOverloadedModelSizeDetail(e),
                  ));
                return;
              }
              (o("WALogger").WARN(
                T ||
                  (T = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] stepping model size down to ",
                    " px after overload",
                  ])),
                n,
              ),
                o("WAWebVoipVideoEffectsModelCounters").countModelSizeStepDown(
                  n,
                ));
              return;
            }
            (o("WALogger").WARN(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] the effects worker can't keep up with the camera",
                ])),
            ),
              this.$33(
                "overloaded",
                o(
                  "WAWebVoipVideoEffectsModelCounters",
                ).getOverloadedModelSizeDetail(e),
              ));
          }),
          (n.$44 = function () {
            this.$2
              ? this.$32("context_lost")
              : this.$33("start_error", "stopped_start_error_context_lost");
          }),
          (n.$45 = function () {
            this.$15 !== 0 &&
              (this.$16++, this.$16 >= O && ((this.$15 = 0), (this.$16 = 0)));
          }),
          (n.$36 = function () {
            ((this.$17 = null), (this.$15 = 0), (this.$16 = 0));
          }),
          (n.$32 = function (t) {
            if (this.$2 && this.$38() && this.$15 < F) {
              (this.$15++,
                (this.$16 = 0),
                o("WAWebVoipVideoEffectsODS").logVideoEffects(
                  t === "context_lost"
                    ? "worker_recovery_context_lost"
                    : "worker_recovery_timeout",
                ),
                o("WALogger").WARN(
                  x ||
                    (x = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] restarting effects worker after ",
                      "",
                    ])),
                  t,
                ),
                this.$43(),
                (this.$17 = t),
                t === "timeout" && (this.$8 = j()),
                this.$31());
              return;
            }
            this.$33("failed", ee(t));
          }),
          (n.$33 = function (t, n) {
            var e = this.$38(),
              r = this.$17;
            (this.$36(),
              this.$43(),
              e
                ? r != null && t !== "too_slow" && t !== "start_failed"
                  ? o("WAWebVoipVideoEffectsState").stopVideoEffects("failed", {
                      detail: ee(r),
                    })
                  : o("WAWebVoipVideoEffectsState").stopVideoEffects(t, {
                      detail: n,
                    })
                : this.$31());
          }),
          (n.$43 = function () {
            this.$51(this.$25.take());
            var e = this.$1;
            ((this.$1 = null),
              (this.$2 = !1),
              (this.$23 = null),
              (this.$24 = !1),
              (this.$19 = null),
              (this.$20 = !1),
              (this.$21 = !1),
              (this.$14 = 0),
              this.$26.reset(),
              this.$39());
            var t = Array.from(this.$12.values());
            (this.$12.clear(),
              t.forEach(function (e) {
                var t = e.resolve,
                  n = e.timeoutId;
                (self.clearTimeout(n), t(null));
              }),
              e == null || e.close());
          }),
          (n.$34 = function () {
            var e = this,
              t =
                this.$1 != null ||
                this.$5 ||
                o(
                  "WAWebVoipVideoEffectsState",
                ).hasVideoEffectsChoiceToRestore();
            t && this.$11 == null
              ? (this.$11 = self.setInterval(function () {
                  return e.$52();
                }, U))
              : !t &&
                this.$11 != null &&
                (self.clearInterval(this.$11), (this.$11 = null));
          }),
          (n.$52 = function () {
            var e = j();
            (this.$51(this.$25.takeIfDue(e)),
              this.$5 &&
                this.$12.size === 0 &&
                e - this.$8 > B &&
                ((this.$5 = !1), this.$51(this.$25.take()), this.$31()),
              !this.$5 && (this.$6 || e - this.$8 >= W) && this.$29(),
              this.$1 != null &&
                !this.$38() &&
                e - this.$9 > q &&
                (o("WALogger").LOG(
                  $ ||
                    ($ = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [effects] stopping the idle effects worker",
                    ])),
                ),
                o("WAWebVoipVideoEffectsODS").logVideoEffects(
                  "worker_idle_stop",
                ),
                this.$36(),
                this.$43(),
                this.$31()),
              this.$34());
          }),
          (n.$29 = function () {
            ((this.$6 = !1),
              (this.$7 = !1),
              o(
                "WAWebVoipVideoEffectsState",
              ).restoreRememberedVideoEffectsChoice());
          }),
          (n.$39 = function () {
            this.$10 != null &&
              (self.clearTimeout(this.$10), (this.$10 = null));
          }),
          t
        );
      })(),
      Z = new J();
    function ee(e) {
      return e === "context_lost"
        ? "stopped_failed_context_lost"
        : "stopped_failed_timeout";
    }
    async function te(e) {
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
    ((l.WAWebVoipVideoEffectsProcessor = J), (l.videoEffectsProcessor = Z));
  },
  98,
);
