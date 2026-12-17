__d(
  "WAWebVoipVideoEffectsWorker",
  [
    "WAWebVoipBackgroundBlurLevel",
    "WAWebVoipBackgroundBlurStrength",
    "WAWebVoipBackgroundSegmentationCadence",
    "WAWebVoipBackgroundSegmentationSize",
    "WAWebVoipBackgroundSegmenter",
    "WAWebVoipVideoEffectsCompositor",
    "WAWebVoipVideoEffectsFrameStats",
    "WAWebVoipVideoEffectsWorkerMessageTypes",
    "WAWebVoipWasmSimdSupport",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        antialias: !1,
        depth: !1,
        failIfMajorPerformanceCaveat: !0,
        preserveDrawingBuffer: !1,
        stencil: !1,
      },
      s = /swiftshader|llvmpipe|softpipe|basic render|software/i,
      u = 4,
      c = 8,
      d = (function () {
        function e(e, t) {
          ((this.$3 = []), (this.$1 = e), (this.$2 = t));
        }
        var t = e.prototype;
        return (
          (t.measure = function (t, n) {
            this.collect(t);
            var e = this.$1;
            if (this.$3.length >= c) {
              n();
              return;
            }
            var r = e.createQuery();
            if (r == null) {
              n();
              return;
            }
            e.beginQuery(this.$2.TIME_ELAPSED_EXT, r);
            var o = !1;
            try {
              (n(), (o = !0));
            } finally {
              (e.endQuery(this.$2.TIME_ELAPSED_EXT),
                o ? this.$3.push(r) : e.deleteQuery(r));
            }
          }),
          (t.collect = function (t) {
            var e = this.$1;
            if (this.$3.length !== 0) {
              for (var n = []; this.$3.length > 0; ) {
                var r = this.$3[0];
                if (!e.getQueryParameter(r, e.QUERY_RESULT_AVAILABLE)) break;
                (this.$3.shift(), n.push(r));
              }
              if (n.length !== 0) {
                if (e.getParameter(this.$2.GPU_DISJOINT_EXT)) {
                  for (var o of n) e.deleteQuery(o);
                  this.$4();
                  return;
                }
                for (var a of n) {
                  var i = e.getQueryParameter(a, e.QUERY_RESULT);
                  (e.deleteQuery(a),
                    typeof i == "number" &&
                      Number.isFinite(i) &&
                      i >= 0 &&
                      ((t.gpuMs += i / 1e6), t.gpuSamples++));
                }
              }
            }
          }),
          (t.dispose = function () {
            this.$4();
          }),
          (t.$4 = function () {
            var e = this.$1;
            for (var t of this.$3) e.deleteQuery(t);
            this.$3.length = 0;
          }),
          e
        );
      })();
    function m(e) {
      if (
        typeof e.createQuery != "function" ||
        typeof e.beginQuery != "function" ||
        typeof e.endQuery != "function" ||
        typeof e.getQueryParameter != "function" ||
        typeof e.deleteQuery != "function"
      )
        return null;
      var t = e.getExtension("EXT_disjoint_timer_query_webgl2");
      if (t == null || typeof t != "object") return null;
      var n = t.TIME_ELAPSED_EXT,
        r = t.GPU_DISJOINT_EXT;
      return typeof n != "number" || typeof r != "number"
        ? null
        : new d(e, { GPU_DISJOINT_EXT: r, TIME_ELAPSED_EXT: n });
    }
    var p = (function (e) {
        function t(t, n, r) {
          var o,
            a = r === void 0 ? {} : r,
            i = a.fullSizeMs,
            l = a.unsupportedCause;
          return (
            (o = e.call(this, n) || this),
            (o.detail = n),
            (o.fullSizeMs = i),
            (o.reason = t),
            (o.unsupportedCause = l),
            o
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error)),
      _ = self,
      f = null,
      g = null,
      h = null,
      y = new (o(
        "WAWebVoipBackgroundSegmentationCadence",
      ).WAWebVoipBackgroundSegmentationCadence)(),
      C = A(0),
      b = 0,
      v = o("WAWebVoipBackgroundBlurStrength").getBlurLevelStrength(
        o("WAWebVoipBackgroundBlurLevel").DEFAULT_BACKGROUND_BLUR_LEVEL,
      ),
      S = Promise.resolve(),
      R = 0;
    function L() {
      (_.addEventListener("message", function (e) {
        if (e instanceof MessageEvent) {
          var t = o(
            "WAWebVoipVideoEffectsWorkerMessageTypes",
          ).parseMainToWorkerMessage(e.data);
          if (t == null) {
            V(e.data);
            return;
          }
          if (t.type === "init") R++;
          else if (t.type === "processFrame" && (f == null || R > 0)) {
            U(t.id, t.frame, "video effects: not initialized");
            return;
          }
          S = S.then(function () {
            return E(t);
          }).catch(function (e) {
            K("error", "video effects: " + t.type + " failed: " + String(e));
          });
        }
      }),
        Q({ type: "ready" }));
    }
    function E(e) {
      var t;
      switch (e.type) {
        case "init":
          return x(e.assets, e.maxShortSide);
        case "processFrame":
          return M(e.id, e.frame);
        case "setEffect":
          return (I(e.effect), Promise.resolve());
        case "setImageBlur":
          return (
            (t = f) == null || t.compositor.setImageBlur(e.strength),
            Promise.resolve()
          );
        case "setModelSize":
          return (k(e.shortSide), Promise.resolve());
      }
    }
    function k(e) {
      var t = f;
      if (!(t == null || t.shortSide <= e)) {
        B(_.performance.now());
        var n =
          e < o("WAWebVoipBackgroundSegmentationSize").FULL_SHORT_SIDE &&
          (t.boxInput || N(t.compositor));
        ((f = babelHelpers.extends({}, t, { boxInput: n, shortSide: e })),
          K("log", "video effects: stepped model size down to " + e + " px"));
      }
    }
    function I(e) {
      if (((g = null), e.kind === "blur")) {
        var t;
        ((v = e.strength),
          (t = f) == null || t.compositor.setBlurStrength(e.strength));
        return;
      }
      g = D(e.pickSequence, !1);
      try {
        var n,
          r = (n = f) == null ? void 0 : n.compositor;
        if (r == null) {
          K(
            "warn",
            "video effects: dropped a background image sent before init",
          );
          return;
        }
        r.setImageBlur(e.blur);
        var o = r.setBackgroundImage({
          columns: e.columns,
          rows: e.rows,
          tiles: e.tiles,
        });
        ((g = D(e.pickSequence, !0)), T(o));
      } finally {
        for (var a of e.tiles) a.close();
      }
    }
    function T(e) {
      e != null && K("warn", "video effects: keeping full background: " + e);
    }
    function D(e, t) {
      return e == null ? null : { sequence: e, applied: t };
    }
    async function x(e, t) {
      try {
        await $(e, t);
      } finally {
        R--;
      }
    }
    async function $(t, n) {
      var a = _.performance.now();
      H();
      var i = {};
      try {
        if (!("OffscreenCanvas" in _) || !("VideoFrame" in _))
          throw new p("unsupported", "OffscreenCanvas or VideoFrame missing", {
            unsupportedCause: "no_api",
          });
        if (!o("WAWebVoipWasmSimdSupport").supportsWasmSimd())
          throw new p("unsupported", "no wasm SIMD", {
            unsupportedCause: "no_simd",
          });
        var l = new OffscreenCanvas(1, 1);
        ((i.canvas = l),
          (h = l),
          l.addEventListener("webglcontextlost", function () {
            h === l && Q({ type: "contextLost" });
          }));
        var c = l.getContext("webgl2", e);
        if (c == null)
          throw new p("unsupported", "no WebGL2 that renders on the GPU", {
            unsupportedCause: "no_webgl2",
          });
        i.gl = c;
        var d = j(c);
        if (s.test(d)) throw new p("software_gpu", d);
        var g = new (o(
          "WAWebVoipVideoEffectsCompositor",
        ).WAWebVoipVideoEffectsCompositor)(l, c);
        (g.setBlurStrength(v), (i.compositor = g));
        var y = await o(
          "WAWebVoipBackgroundSegmenter",
        ).WAWebVoipBackgroundSegmenter.create(t, function (e) {
          return K("warn", "segmentation runtime: " + e);
        });
        i.segmenter = y;
        var C = o("WAWebVoipBackgroundSegmentationSize").pickSegmentationSize(
          function (e) {
            return y.warmUp(u, e);
          },
          n != null
            ? n
            : o("WAWebVoipBackgroundSegmentationSize").FULL_SHORT_SIDE,
        );
        if (C.kind === "no_time")
          throw r("err")(
            "video effects: warm-up returned no mask at " + C.shortSide + " px",
          );
        if (C.kind === "too_slow") {
          var b;
          throw new p(
            "too_slow",
            "the model took " +
              o(
                "WAWebVoipBackgroundSegmentationSize",
              ).describeSegmentationTimes(C.times) +
              " at best, over " +
              o("WAWebVoipBackgroundSegmentationSize").MAX_WARM_UP_MS +
              " ms",
            {
              fullSizeMs:
                (b = o("WAWebVoipBackgroundSegmentationSize").getFullSizeTime(
                  C.times,
                )) != null
                  ? b
                  : void 0,
            },
          );
        }
        if (c.isContextLost())
          throw r("err")("video effects: WebGL context lost during init");
        var S = m(c);
        i.gpuTimer = S;
        var R = C.fullSizeMs,
          L = C.modelMs,
          E = C.shortSide;
        ((f = {
          boxInput:
            E < o("WAWebVoipBackgroundSegmentationSize").FULL_SHORT_SIDE &&
            N(g),
          canvas: l,
          compositor: g,
          gl: c,
          gpuTimer: S,
          segmenter: y,
          shortSide: E,
        }),
          Q({
            type: "initDone",
            canStepDown: !0,
            fullSizeMs: R != null ? R : void 0,
            gpu: d,
            initMs: _.performance.now() - a,
            modelMs: L,
            shortSide: E,
          }));
      } catch (e) {
        (G(i),
          Q(
            e instanceof p
              ? P(e)
              : {
                  type: "initFailed",
                  reason: "error",
                  detail: e instanceof Error ? e.message : String(e),
                },
          ));
      }
    }
    function P(e) {
      var t = e.detail,
        n = e.fullSizeMs,
        r = e.reason,
        o = e.unsupportedCause;
      return n != null
        ? { type: "initFailed", reason: r, detail: t, fullSizeMs: n }
        : o != null
          ? { type: "initFailed", reason: r, detail: t, unsupportedCause: o }
          : { type: "initFailed", reason: r, detail: t };
    }
    function N(e) {
      try {
        return (e.prepareModelInputBox(), !0);
      } catch (e) {
        return (
          K(
            "warn",
            "video effects: the model's input is shrunk without a box: " +
              String(e),
          ),
          !1
        );
      }
    }
    async function M(e, t) {
      var n = f,
        o = _.performance.now(),
        a = null;
      try {
        var i, l, s;
        if (n == null) throw r("err")("video effects: not initialized");
        var u = n.canvas,
          c = n.compositor,
          d = n.gl,
          m = n.gpuTimer,
          p = n.segmenter;
        if (d.isContextLost())
          throw r("err")("video effects: WebGL context lost");
        var g = t.displayWidth,
          h = t.displayHeight,
          b = y.startFrame(o);
        b === "fresh" && (c.dropMask(), p.resetTracking(), O(o));
        var v = b !== "reuse" || !c.hasMaskFor(g, h),
          S = _.performance.now();
        c.setFrame(t);
        var R = _.performance.now(),
          L = null;
        v && (L = w(n, g, h));
        var E = (i = (l = L) == null ? void 0 : l.skipped) != null ? i : !1,
          k = L != null && !E;
        if (!c.hasMaskFor(g, h))
          throw r("err")("video effects: no person mask for this frame");
        var I = 0,
          T = function () {
            var e = _.performance.now();
            (c.render(), (I = _.performance.now() - e));
          };
        m != null ? m.measure(C, T) : T();
        var D = new VideoFrame(u, {
          duration: (s = t.duration) != null ? s : void 0,
          timestamp: t.timestamp,
        });
        a = D;
        var x = _.performance.now();
        (C.frames++,
          (C.uploadMs += R - S),
          (C.renderMs += I),
          L != null &&
            ((C.framing = L.framing),
            (C.readMs += L.readMs),
            L.skipped
              ? C.skipped++
              : (C.segmented++,
                (C.modelMs += L.modelMs),
                (C.maxModelMs = Math.max(C.maxModelMs, L.modelMs)),
                (C.maskMs += L.maskMs))));
        var $ = y.finishFrame(x, k, E);
        (q(e, D, x - o, k), (a = null), $ != null && W($), F(x));
      } catch (t) {
        var P;
        ((P = a) == null || P.close(),
          Q({ type: "frameFailed", id: e, detail: String(t) }));
      } finally {
        t.close();
      }
    }
    function w(e, t, n) {
      var r = e.boxInput,
        a = e.compositor,
        i = e.segmenter,
        l = e.shortSide,
        s = o("WAWebVoipBackgroundSegmenter").getModelFraming(t, n, l),
        u = _.performance.now(),
        c = a.readModelInput(
          s,
          r
            ? o("WAWebVoipBackgroundSegmentationSize").getModelInputBoxTaps(
                l,
                t,
                n,
              )
            : 0,
        ),
        d = _.performance.now(),
        m = i.segment(c, s),
        p = _.performance.now(),
        f = i.didLastSegmentSkip(),
        g = d - u;
      if (f)
        return (
          a.hasMaskFor(t, n) ||
            a.updateMask(m, s.contentWidth, s.contentHeight),
          { framing: s, maskMs: 0, modelMs: 0, readMs: g, skipped: !0 }
        );
      a.updateMask(m, s.contentWidth, s.contentHeight);
      var h = _.performance.now();
      return {
        framing: s,
        maskMs: h - p,
        modelMs: p - d,
        readMs: g,
        skipped: !1,
      };
    }
    function A(e) {
      return {
        frames: 0,
        framing: null,
        gpuMs: 0,
        gpuSamples: 0,
        maskMs: 0,
        maxModelMs: 0,
        modelMs: 0,
        readMs: 0,
        renderMs: 0,
        segmented: 0,
        sinceMs: e,
        skipped: 0,
        uploadMs: 0,
      };
    }
    function F(e) {
      var t = C,
        n = t.sinceMs;
      e - n >=
        o("WAWebVoipVideoEffectsFrameStats").getSummaryIntervalMs(n - b) &&
        B(e);
    }
    function O(e) {
      (B(e), (b = e));
    }
    function B(e) {
      var t;
      (t = f) == null || (t = t.gpuTimer) == null || t.collect(C);
      var n = C,
        r = n.frames,
        o = n.framing,
        a = n.gpuMs,
        i = n.gpuSamples,
        l = n.maskMs,
        s = n.maxModelMs,
        u = n.modelMs,
        c = n.readMs,
        d = n.renderMs,
        m = n.segmented,
        p = n.skipped,
        _ = n.uploadMs;
      if (((C = A(e)), r !== 0)) {
        var g = function (t, n) {
            return (t / n).toFixed(1);
          },
          h = i > 0 ? ", gpu " + (a / i).toFixed(2) + " ms (" + i + ")" : "",
          y = m + p,
          b = p > 0 ? ", " + p + " still-skipped" : "";
        if (m === 0 || o == null) {
          var v = y > 0 ? ", read " + g(c, y) + " ms" : "";
          K(
            "log",
            "video effects: " +
              r +
              " frames (0 segmented" +
              b +
              "): upload " +
              g(_, r) +
              " ms" +
              v +
              ", render " +
              g(d, r) +
              " ms" +
              h,
          );
          return;
        }
        K(
          "log",
          "video effects: " +
            r +
            " frames (" +
            m +
            " segmented" +
            b +
            " at " +
            o.width +
            "x" +
            o.height +
            ", frame " +
            o.contentWidth +
            "x" +
            o.contentHeight +
            "): upload " +
            g(_, r) +
            " ms, read " +
            g(c, y) +
            " ms, model " +
            g(u, m) +
            " ms (max " +
            s.toFixed(1) +
            "), mask " +
            g(l, m) +
            " ms, render " +
            g(d, r) +
            " ms" +
            h,
        );
      }
    }
    function W(e) {
      var t = e.averageMs,
        n = e.budgetMs,
        r = e.reusedMs,
        o = e.segmentedMs,
        a = e.stride,
        i = function (t) {
          return t.toFixed(1);
        };
      K(
        "log",
        "video effects: segmenting " +
          (a === 1 ? "every frame" : "1 in " + a + " frames") +
          ": segmented frames take " +
          i(o) +
          " ms and others " +
          i(r) +
          " ms, so " +
          i(t) +
          " ms a frame against a " +
          i(n) +
          " ms budget",
      );
    }
    function q(e, t, n, r) {
      var o = {
          type: "frameProcessed",
          id: e,
          frame: t,
          processMs: n,
          segmented: r,
        },
        a = g;
      (Q(a == null ? o : babelHelpers.extends({}, o, { pickResult: a }), [t]),
        (g = null));
    }
    function U(e, t, n) {
      (t.close(), Q({ type: "frameFailed", id: e, detail: n }));
    }
    function V(e) {
      (o("WAWebVoipVideoEffectsWorkerMessageTypes").closeDroppedMessage(e),
        K("error", "video effects: dropped a malformed message"));
    }
    function H() {
      g = null;
      var e = f;
      if (
        ((f = null),
        (y = new (o(
          "WAWebVoipBackgroundSegmentationCadence",
        ).WAWebVoipBackgroundSegmentationCadence)()),
        (b = _.performance.now()),
        (C = A(b)),
        e != null)
      ) {
        var t = e.canvas,
          n = e.compositor,
          r = e.gl,
          a = e.gpuTimer,
          i = e.segmenter;
        G({ canvas: t, compositor: n, gl: r, gpuTimer: a, segmenter: i });
      }
    }
    function G(e) {
      (e.canvas != null && h === e.canvas && (h = null),
        z("gpu timer", function () {
          var t;
          return (t = e.gpuTimer) == null ? void 0 : t.dispose();
        }),
        z("segmenter", function () {
          var t;
          return (t = e.segmenter) == null ? void 0 : t.close();
        }),
        z("compositor", function () {
          var t;
          return (t = e.compositor) == null ? void 0 : t.dispose();
        }),
        z("context", function () {
          var t;
          return (t = e.gl) == null ||
            (t = t.getExtension("WEBGL_lose_context")) == null
            ? void 0
            : t.loseContext();
        }));
    }
    function z(e, t) {
      try {
        t();
      } catch (t) {
        K("warn", "video effects: releasing " + e + " failed: " + String(t));
      }
    }
    function j(e) {
      var t = e.getExtension("WEBGL_debug_renderer_info"),
        n = e.getParameter(t != null ? t.UNMASKED_RENDERER_WEBGL : e.RENDERER);
      return typeof n == "string" ? n : "unknown";
    }
    function K(e, t) {
      Q({ type: "log", level: e, message: t });
    }
    function Q(e, t) {
      _.postMessage(e, t != null ? t : []);
    }
    l.default = L;
  },
  98,
);
