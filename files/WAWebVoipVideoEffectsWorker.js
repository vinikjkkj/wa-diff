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
      c = (function (e) {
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
      d = self,
      m = null,
      p = null,
      _ = new (o(
        "WAWebVoipBackgroundSegmentationCadence",
      ).WAWebVoipBackgroundSegmentationCadence)(),
      f = x(0),
      g = 0,
      h = o("WAWebVoipBackgroundBlurStrength").getBlurLevelStrength(
        o("WAWebVoipBackgroundBlurLevel").DEFAULT_BACKGROUND_BLUR_LEVEL,
      ),
      y = Promise.resolve(),
      C = 0;
    function b() {
      (d.addEventListener("message", function (e) {
        if (e instanceof MessageEvent) {
          var t = o(
            "WAWebVoipVideoEffectsWorkerMessageTypes",
          ).parseMainToWorkerMessage(e.data);
          if (t == null) {
            A(e.data);
            return;
          }
          if (t.type === "init") C++;
          else if (t.type === "processFrame" && (m == null || C > 0)) {
            w(t.id, t.frame, "video effects: not initialized");
            return;
          }
          y = y
            .then(function () {
              return v(t);
            })
            .catch(function (e) {
              q("error", "video effects: " + t.type + " failed: " + String(e));
            });
        }
      }),
        U({ type: "ready" }));
    }
    function v(e) {
      var t;
      switch (e.type) {
        case "init":
          return L(e.assets);
        case "processFrame":
          return T(e.id, e.frame);
        case "setEffect":
          return (R(e.effect), Promise.resolve());
        case "setImageBlur":
          return (
            (t = m) == null || t.compositor.setImageBlur(e.strength),
            Promise.resolve()
          );
        case "setModelSize":
          return (S(e.shortSide), Promise.resolve());
      }
    }
    function S(e) {
      var t = m;
      if (!(t == null || t.shortSide <= e)) {
        N(d.performance.now());
        var n =
          e < o("WAWebVoipBackgroundSegmentationSize").FULL_SHORT_SIDE &&
          (t.boxInput || I(t.compositor));
        ((m = babelHelpers.extends({}, t, { boxInput: n, shortSide: e })),
          q("log", "video effects: stepped model size down to " + e + " px"));
      }
    }
    function R(e) {
      if (e.kind === "blur") {
        var t;
        ((h = e.strength),
          (t = m) == null || t.compositor.setBlurStrength(e.strength));
        return;
      }
      try {
        var n,
          r = (n = m) == null ? void 0 : n.compositor;
        if (r == null) {
          q(
            "warn",
            "video effects: dropped a background image sent before init",
          );
          return;
        }
        (r.setImageBlur(e.blur),
          r.setBackgroundImage({
            columns: e.columns,
            rows: e.rows,
            tiles: e.tiles,
          }));
      } finally {
        for (var o of e.tiles) o.close();
      }
    }
    async function L(e) {
      try {
        await E(e);
      } finally {
        C--;
      }
    }
    async function E(t) {
      var n = d.performance.now();
      F();
      var a = {};
      try {
        if (!("OffscreenCanvas" in d) || !("VideoFrame" in d))
          throw new c("unsupported", "OffscreenCanvas or VideoFrame missing", {
            unsupportedCause: "no_api",
          });
        if (!o("WAWebVoipWasmSimdSupport").supportsWasmSimd())
          throw new c("unsupported", "no wasm SIMD", {
            unsupportedCause: "no_simd",
          });
        var i = new OffscreenCanvas(1, 1);
        ((a.canvas = i),
          (p = i),
          i.addEventListener("webglcontextlost", function () {
            p === i && U({ type: "contextLost" });
          }));
        var l = i.getContext("webgl2", e);
        if (l == null)
          throw new c("unsupported", "no WebGL2 that renders on the GPU", {
            unsupportedCause: "no_webgl2",
          });
        a.gl = l;
        var _ = W(l);
        if (s.test(_)) throw new c("software_gpu", _);
        var f = new (o(
          "WAWebVoipVideoEffectsCompositor",
        ).WAWebVoipVideoEffectsCompositor)(i, l);
        (f.setBlurStrength(h), (a.compositor = f));
        var g = await o(
          "WAWebVoipBackgroundSegmenter",
        ).WAWebVoipBackgroundSegmenter.create(t, function (e) {
          return q("warn", "segmentation runtime: " + e);
        });
        a.segmenter = g;
        var y = o("WAWebVoipBackgroundSegmentationSize").pickSegmentationSize(
          function (e) {
            return g.warmUp(u, e);
          },
        );
        if (y.kind === "no_time")
          throw r("err")(
            "video effects: warm-up returned no mask at " + y.shortSide + " px",
          );
        if (y.kind === "too_slow") {
          var C;
          throw new c(
            "too_slow",
            "the model took " +
              o(
                "WAWebVoipBackgroundSegmentationSize",
              ).describeSegmentationTimes(y.times) +
              " at best, over " +
              o("WAWebVoipBackgroundSegmentationSize").MAX_WARM_UP_MS +
              " ms",
            { fullSizeMs: (C = y.times[0]) == null ? void 0 : C.ms },
          );
        }
        if (l.isContextLost())
          throw r("err")("video effects: WebGL context lost during init");
        var b = y.fullSizeMs,
          v = y.modelMs,
          S = y.shortSide;
        ((m = {
          boxInput:
            S < o("WAWebVoipBackgroundSegmentationSize").FULL_SHORT_SIDE &&
            I(f),
          canvas: i,
          compositor: f,
          gl: l,
          segmenter: g,
          shortSide: S,
        }),
          U({
            type: "initDone",
            canStepDown: !0,
            fullSizeMs: b,
            gpu: _,
            initMs: d.performance.now() - n,
            modelMs: v,
            shortSide: S,
          }));
      } catch (e) {
        (O(a),
          U(
            e instanceof c
              ? k(e)
              : {
                  type: "initFailed",
                  reason: "error",
                  detail: e instanceof Error ? e.message : String(e),
                },
          ));
      }
    }
    function k(e) {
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
    function I(e) {
      try {
        return (e.prepareModelInputBox(), !0);
      } catch (e) {
        return (
          q(
            "warn",
            "video effects: the model's input is shrunk without a box: " +
              String(e),
          ),
          !1
        );
      }
    }
    async function T(e, t) {
      var n = m,
        o = d.performance.now(),
        a = null;
      try {
        var i;
        if (n == null) throw r("err")("video effects: not initialized");
        var l = n.canvas,
          s = n.compositor,
          u = n.gl,
          c = n.segmenter;
        if (u.isContextLost())
          throw r("err")("video effects: WebGL context lost");
        var p = t.displayWidth,
          f = t.displayHeight,
          g = _.startFrame(o);
        g === "fresh" && (s.dropMask(), c.resetTracking(), P(o));
        var h = g !== "reuse" || !s.hasMaskFor(p, f);
        if ((s.setFrame(t), h && D(n, p, f), !s.hasMaskFor(p, f)))
          throw r("err")("video effects: no person mask for this frame");
        s.render();
        var y = new VideoFrame(l, {
          duration: (i = t.duration) != null ? i : void 0,
          timestamp: t.timestamp,
        });
        a = y;
        var C = d.performance.now(),
          b = _.finishFrame(C, h);
        (U(
          {
            type: "frameProcessed",
            id: e,
            frame: y,
            processMs: C - o,
            segmented: h,
          },
          [y],
        ),
          (a = null),
          b != null && M(b),
          $(C));
      } catch (t) {
        var v;
        ((v = a) == null || v.close(),
          U({ type: "frameFailed", id: e, detail: String(t) }));
      } finally {
        t.close();
      }
    }
    function D(e, t, n) {
      var r = e.boxInput,
        a = e.compositor,
        i = e.segmenter,
        l = e.shortSide,
        s = o("WAWebVoipBackgroundSegmenter").getModelFraming(t, n, l),
        u = d.performance.now(),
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
        m = d.performance.now(),
        p = i.segment(c, s),
        _ = d.performance.now();
      a.updateMask(p, s.contentWidth, s.contentHeight);
      var g = f,
        h = _ - m;
      (g.frames++,
        (g.framing = s),
        (g.readMs += m - u),
        (g.modelMs += h),
        (g.maxModelMs = Math.max(g.maxModelMs, h)),
        (g.maskMs += d.performance.now() - _));
    }
    function x(e) {
      return {
        frames: 0,
        framing: null,
        maskMs: 0,
        maxModelMs: 0,
        modelMs: 0,
        readMs: 0,
        sinceMs: e,
      };
    }
    function $(e) {
      var t = f,
        n = t.sinceMs;
      e - n >=
        o("WAWebVoipVideoEffectsFrameStats").getSummaryIntervalMs(n - g) &&
        N(e);
    }
    function P(e) {
      (N(e), (g = e));
    }
    function N(e) {
      var t = f,
        n = t.frames,
        r = t.framing,
        o = t.maskMs,
        a = t.maxModelMs,
        i = t.modelMs,
        l = t.readMs;
      if (((f = x(e)), !(n === 0 || r == null))) {
        var s = function (t) {
          return (t / n).toFixed(1);
        };
        q(
          "log",
          "video effects: segmented " +
            n +
            " frames at " +
            r.width +
            "x" +
            r.height +
            " (frame " +
            r.contentWidth +
            "x" +
            r.contentHeight +
            "): read " +
            s(l) +
            " ms, model " +
            s(i) +
            " ms (max " +
            a.toFixed(1) +
            "), mask " +
            s(o) +
            " ms",
        );
      }
    }
    function M(e) {
      var t = e.averageMs,
        n = e.budgetMs,
        r = e.reusedMs,
        o = e.segmentedMs,
        a = e.stride,
        i = function (t) {
          return t.toFixed(1);
        };
      q(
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
    function w(e, t, n) {
      (t.close(), U({ type: "frameFailed", id: e, detail: n }));
    }
    function A(e) {
      (o("WAWebVoipVideoEffectsWorkerMessageTypes").closeDroppedMessage(e),
        q("error", "video effects: dropped a malformed message"));
    }
    function F() {
      var e = m;
      if (
        ((m = null),
        (_ = new (o(
          "WAWebVoipBackgroundSegmentationCadence",
        ).WAWebVoipBackgroundSegmentationCadence)()),
        (g = d.performance.now()),
        (f = x(g)),
        e != null)
      ) {
        var t = e.canvas,
          n = e.compositor,
          r = e.gl,
          a = e.segmenter;
        O({ canvas: t, compositor: n, gl: r, segmenter: a });
      }
    }
    function O(e) {
      (e.canvas != null && p === e.canvas && (p = null),
        B("segmenter", function () {
          var t;
          return (t = e.segmenter) == null ? void 0 : t.close();
        }),
        B("compositor", function () {
          var t;
          return (t = e.compositor) == null ? void 0 : t.dispose();
        }),
        B("context", function () {
          var t;
          return (t = e.gl) == null ||
            (t = t.getExtension("WEBGL_lose_context")) == null
            ? void 0
            : t.loseContext();
        }));
    }
    function B(e, t) {
      try {
        t();
      } catch (t) {
        q("warn", "video effects: releasing " + e + " failed: " + String(t));
      }
    }
    function W(e) {
      var t = e.getExtension("WEBGL_debug_renderer_info"),
        n = e.getParameter(t != null ? t.UNMASKED_RENDERER_WEBGL : e.RENDERER);
      return typeof n == "string" ? n : "unknown";
    }
    function q(e, t) {
      U({ type: "log", level: e, message: t });
    }
    function U(e, t) {
      d.postMessage(e, t != null ? t : []);
    }
    l.default = b;
  },
  98,
);
