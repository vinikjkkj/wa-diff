__d(
  "WAWebVoipVideoEffectsAvailability",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebVoipVideoEffectsAssetsConfig",
    "WAWebVoipWasmSimdSupport",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = /swiftshader|llvmpipe|softpipe|basic render|software/i,
      u = 4,
      c = 3e4,
      d = null,
      m = null,
      p = !1,
      _ = !1,
      f = new Set();
    function g(e) {
      var t = e.getExtension("WEBGL_debug_renderer_info"),
        n = e.getParameter(t != null ? t.UNMASKED_RENDERER_WEBGL : e.RENDERER);
      return typeof n == "string" && s.test(n);
    }
    function h() {
      var e = self.OffscreenCanvas,
        t = self.navigator.hardwareConcurrency;
      if (
        (typeof t == "number" && t < u) ||
        typeof self.VideoFrame != "function" ||
        typeof self.Worker != "function" ||
        typeof e != "function" ||
        !o("WAWebVoipWasmSimdSupport").supportsWasmSimd()
      )
        return "unsupported";
      try {
        var n = new e(1, 1).getContext("webgl2", {
          failIfMajorPerformanceCaveat: !0,
        });
        if (n == null) return "no_context";
        try {
          return g(n) ? "unsupported" : "supported";
        } finally {
          var r;
          (r = n.getExtension("WEBGL_lose_context")) == null || r.loseContext();
        }
      } catch (e) {
        return "no_context";
      }
    }
    function y() {
      var e = d,
        t = m;
      if (e != null && (t == null || self.performance.now() < t)) return e;
      var n = h(),
        r = n === "supported";
      return (
        (d = r),
        (m = n === "no_context" ? self.performance.now() + c : null),
        e === !1 && r && b(),
        r
      );
    }
    function C() {
      var e = r("WAWebVoipVideoEffectsAssetsConfig");
      return (
        e.model_url !== "" &&
        e.wasm_binary_url !== "" &&
        e.wasm_loader_url !== ""
      );
    }
    function b() {
      f.forEach(function (t) {
        try {
          t();
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] an availability listener failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("voip-effects-listener-failed");
        }
      });
    }
    function v() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_voip_video_effects",
      ) !== !0 ||
        k() ||
        !C()
        ? !1
        : y();
    }
    function S() {
      ((p = !0), b());
    }
    function R() {
      ((_ = !0), b());
    }
    function L(e) {
      return (
        f.add(e),
        function () {
          f.delete(e);
        }
      );
    }
    function E() {
      return p;
    }
    function k() {
      return p || _;
    }
    ((l.isVideoEffectsAvailable = v),
      (l.markVideoEffectsTooSlow = S),
      (l.markVideoEffectsUnableToStart = R),
      (l.subscribeToVideoEffectsAvailability = L),
      (l.isVideoEffectsTooSlow = E),
      (l.isVideoEffectsRuledOut = k));
  },
  98,
);
