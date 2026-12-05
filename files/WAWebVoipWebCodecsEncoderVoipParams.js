__d(
  "WAWebVoipWebCodecsEncoderVoipParams",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "options.web_vid_enc_refresh_br_on_resize",
      l = "options.web_vid_enc_bitrate_mode",
      s = "options.web_vid_enc_keyframe_interval_ms",
      u = "options.web_vid_max_capture_backdate_ms",
      c = 1e3,
      d = /^\d*\.?\d*$/,
      m = 1e3,
      p = 6e4,
      _ = 3e3;
    function f(e, t, n) {
      if (t || n) return "variable";
      try {
        return b(e, l) ? "constant" : "variable";
      } catch (e) {
        return "variable";
      }
    }
    function g(e) {
      try {
        var t,
          n = (t = e == null ? void 0 : e.getVoipParam(u)) != null ? t : "";
        return d.test(n) && Number(n) >= c;
      } catch (e) {
        return !1;
      }
    }
    function h(t) {
      try {
        return b(t, e);
      } catch (e) {
        return !1;
      }
    }
    function y(e, t) {
      if (t) return _;
      try {
        var n = Number(e == null ? void 0 : e.getVoipParam(s));
        return n >= m && n <= p ? n : _;
      } catch (e) {
        return _;
      }
    }
    function C(e, t, n) {
      return e === t ? n + 1 : null;
    }
    function b(e, t) {
      var n = e == null ? void 0 : e.getVoipParam(t).trim().toLowerCase();
      return n === "1" || n === "true";
    }
    ((i.DEFAULT_KEYFRAME_INTERVAL_MS = _),
      (i.getEncoderBitrateMode = f),
      (i.isLegacyCaptureBackdate = g),
      (i.shouldRefreshBitrateOnResize = h),
      (i.getKeyframeIntervalMs = y),
      (i.getBitrateRefreshAfterResize = C));
  },
  66,
);
