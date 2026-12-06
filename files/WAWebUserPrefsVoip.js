__d(
  "WAWebUserPrefsVoip",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebLocalStorage",
    "WAWebUserPrefsStore",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "calls_tab_last_seen",
      u = "selected_audio_input_device",
      c = "selected_audio_output_device",
      d = "selected_video_input_device",
      m = "video_effects_enabled",
      p = "video_effects_on_ms_since_kept_choice",
      _ = "background_blur_level",
      f = "background_blur_strength",
      g = "background_image",
      h = "background_color",
      y = "last_call_rating_time",
      C = "sctp_prewarm_slow",
      b = "webcodecs_capability",
      v = -1;
    function S() {
      var e = r("WAWebUserPrefsStore").get(s);
      return typeof e == "number" ? e : 0;
    }
    function R() {
      var e = o("WATimeUtils").unixTime();
      r("WAWebUserPrefsStore").set(s, e);
    }
    function L() {
      var e = r("WAWebUserPrefsStore").get(u);
      return typeof e == "string" ? e : null;
    }
    function E(e) {
      r("WAWebUserPrefsStore").set(u, e);
    }
    function k() {
      var e = r("WAWebUserPrefsStore").get(c);
      return typeof e == "string" ? e : null;
    }
    function I(e) {
      r("WAWebUserPrefsStore").set(c, e);
    }
    function T() {
      var e = r("WAWebUserPrefsStore").get(d);
      return typeof e == "string" ? e : null;
    }
    function D(e) {
      r("WAWebUserPrefsStore").set(d, e);
    }
    function x() {
      return r("WAWebUserPrefsStore").get(m) === !0;
    }
    function $(e) {
      r("WAWebUserPrefsStore").set(m, e);
    }
    function P() {
      var e = N();
      return typeof e == "number" ? e : null;
    }
    function N() {
      if (r("WAWebLocalStorage") != null)
        try {
          return r("WAWebUserPrefsStore").getPSIgnoringCache(p);
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] could not read the time on",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
      return r("WAWebUserPrefsStore").get(p);
    }
    function M(e) {
      r("WAWebUserPrefsStore").set(p, e);
    }
    function w() {
      var e = r("WAWebUserPrefsStore").get(_);
      return typeof e == "string" ? e : null;
    }
    function A() {
      var e = r("WAWebUserPrefsStore").get(f);
      return typeof e == "number" ? e : null;
    }
    function F(e) {
      r("WAWebUserPrefsStore").set(f, e);
    }
    function O() {
      var e = r("WAWebUserPrefsStore").get(g);
      return typeof e == "string" && e !== "" ? e : null;
    }
    function B(e) {
      r("WAWebUserPrefsStore").set(g, e);
    }
    function W() {
      var e = r("WAWebUserPrefsStore").get(h);
      return typeof e == "string" ? e : null;
    }
    function q(e) {
      r("WAWebUserPrefsStore").set(h, e);
    }
    var U = null;
    function V() {
      return U;
    }
    function H(e) {
      U = e;
    }
    function G() {
      U = null;
    }
    var z = null;
    function j() {
      return z;
    }
    function K(e) {
      z = e;
    }
    function Q() {
      z = null;
    }
    function X() {
      var e = r("WAWebUserPrefsStore").get(y);
      return typeof e == "number" ? e : null;
    }
    function Y(e) {
      r("WAWebUserPrefsStore").set(y, e);
    }
    function J() {
      var e = r("WAWebUserPrefsStore").get(C);
      return e == null ||
        typeof e != "object" ||
        typeof e.ms != "number" ||
        typeof e.at != "number"
        ? null
        : { ms: e.ms, at: e.at };
    }
    function Z(e) {
      var t = { ms: Math.round(e), at: o("WATimeUtils").unixTime() };
      r("WAWebUserPrefsStore").set(C, t);
    }
    function ee() {
      var e = r("WAWebUserPrefsStore").get(b);
      return e == null ||
        typeof e != "object" ||
        typeof e.v != "number" ||
        typeof e.probe != "number" ||
        typeof e.ua != "string"
        ? null
        : {
            v: e.v,
            probe: e.probe,
            ua: e.ua,
            dec: ne(e.dec),
            enc_cam: ne(e.enc_cam),
            enc_ss: ne(e.enc_ss),
          };
    }
    function te(e) {
      r("WAWebUserPrefsStore").set(b, e);
    }
    function ne(e) {
      return e == null ||
        typeof e != "object" ||
        typeof e.ok != "boolean" ||
        typeof e.at != "number"
        ? null
        : { ok: e.ok, at: e.at };
    }
    ((l.SCTP_PREWARM_FAILED_MS = v),
      (l.getCallsTabLastSeenTimestamp = S),
      (l.setCallsTabLastSeenTimestamp = R),
      (l.getSelectedAudioInputDevice = L),
      (l.setSelectedAudioInputDevice = E),
      (l.getSelectedAudioOutputDevice = k),
      (l.setSelectedAudioOutputDevice = I),
      (l.getSelectedVideoInputDevice = T),
      (l.setSelectedVideoInputDevice = D),
      (l.getVideoEffectsEnabled = x),
      (l.setVideoEffectsEnabled = $),
      (l.getVideoEffectsOnMsSinceKeptChoice = P),
      (l.setVideoEffectsOnMsSinceKeptChoice = M),
      (l.getBackgroundBlurLevelPreference = w),
      (l.getBackgroundBlurStrengthPreference = A),
      (l.setBackgroundBlurStrengthPreference = F),
      (l.getBackgroundImagePreference = O),
      (l.setBackgroundImagePreference = B),
      (l.getBackgroundColorPreference = W),
      (l.setBackgroundColorPreference = q),
      (l.getLandingPageVideoDeviceId = V),
      (l.setLandingPageVideoDeviceId = H),
      (l.clearLandingPageVideoDeviceId = G),
      (l.getLandingPageColorIndex = j),
      (l.saveLandingPageColorIndex = K),
      (l.clearLandingPageColorIndex = Q),
      (l.getLastCallRatingTime = X),
      (l.setLastCallRatingTime = Y),
      (l.getSctpPrewarmSlowRecord = J),
      (l.markSctpPrewarmSlow = Z),
      (l.getWebCodecsCapabilityRecord = ee),
      (l.setWebCodecsCapabilityRecord = te));
  },
  98,
);
