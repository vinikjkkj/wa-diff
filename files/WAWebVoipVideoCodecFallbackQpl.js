__d(
  "WAWebVoipVideoCodecFallbackQpl",
  ["$InternalEnum", "WAWebQplFlow", "WAWebVoipVideoCodecFallbackQplEvent"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
        FALLBACK_REQUESTED: "fallback_requested",
        WASM_SWITCH_APPLIED: "wasm_switch_applied",
        CAPTURE_RESTARTED: "capture_restarted",
        FIRST_SW_FRAME: "first_sw_frame",
        FIRST_KEYFRAME_RENDERED: "first_keyframe_rendered",
      }),
      s = "failure_detected",
      u = 3e4,
      c = {
        camera_encoder: { direction: "encoder", source: "camera" },
        screen_share_encoder: { direction: "encoder", source: "screen_share" },
        decoder: { direction: "decoder", source: "all" },
      },
      d = new Map(),
      m = new Map();
    function p(e) {
      return e === "NotSupportedError"
        ? "NotSupportedError"
        : e === "TypeError"
          ? "TypeError"
          : e === "EncodingError"
            ? "EncodingError"
            : e === "OperationError"
              ? "OperationError"
              : e === "stall"
                ? "stall"
                : "other";
    }
    function _(e, t) {
      var n = t.browser,
        r = t.error,
        a = t.failedAt,
        i = o(
          "WAWebVoipVideoCodecFallbackQplEvent",
        ).getVideoCodecFallbackQplEvent();
      if (!(i == null || R(e))) {
        var l = o("WAWebQplFlow").startQplFlow(i, {
          annotations: {
            int: { browser: n },
            string: babelHelpers.extends({}, c[e], { error: r }),
          },
          timeoutInMs: u,
          timestamp: a,
        });
        (l.addPoint(s, void 0, { timestamp: a }), d.set(e, l));
      }
    }
    function f(e, t) {
      var n;
      (n = d.get(e)) == null || n.addPoint(t);
    }
    function g(e, t) {
      R(e) && m.set(e, t);
    }
    function h(e) {
      var t = m.get(e);
      t != null && (f(e, t), C(e));
    }
    function y(e) {
      return R(e);
    }
    function C(e) {
      var t;
      ((t = d.get(e)) == null || t.endSuccess(), L(e));
    }
    function b(e, t) {
      var n;
      ((n = d.get(e)) == null || n.endFail(t), L(e));
    }
    function v(e) {
      var t;
      ((t = d.get(e)) == null || t.endCancel(), L(e));
    }
    function S() {
      for (var e of d.values()) e.endCancel();
      (d.clear(), m.clear());
    }
    function R(e) {
      var t = d.get(e);
      return t == null ? !1 : t.hasPassedTimeout() ? (L(e), !1) : !0;
    }
    function L(e) {
      (d.delete(e), m.delete(e));
    }
    ((l.VideoCodecFallbackQplPoint = e),
      (l.toVideoCodecFallbackError = p),
      (l.startVideoCodecFallbackQpl = _),
      (l.videoCodecFallbackQplAddPoint = f),
      (l.holdVideoCodecFallbackQplEnd = g),
      (l.endVideoCodecFallbackQplAtHeldEnd = h),
      (l.isVideoCodecFallbackQplRunning = y),
      (l.endVideoCodecFallbackQplSuccess = C),
      (l.endVideoCodecFallbackQplFail = b),
      (l.cancelVideoCodecFallbackQpl = v),
      (l.cancelVideoCodecFallbackQpls = S));
  },
  98,
);
