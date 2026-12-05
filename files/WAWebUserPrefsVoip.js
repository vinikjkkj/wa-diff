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
      b = -1;
    function v() {
      var e = r("WAWebUserPrefsStore").get(s);
      return typeof e == "number" ? e : 0;
    }
    function S() {
      var e = o("WATimeUtils").unixTime();
      r("WAWebUserPrefsStore").set(s, e);
    }
    function R() {
      var e = r("WAWebUserPrefsStore").get(u);
      return typeof e == "string" ? e : null;
    }
    function L(e) {
      r("WAWebUserPrefsStore").set(u, e);
    }
    function E() {
      var e = r("WAWebUserPrefsStore").get(c);
      return typeof e == "string" ? e : null;
    }
    function k(e) {
      r("WAWebUserPrefsStore").set(c, e);
    }
    function I() {
      var e = r("WAWebUserPrefsStore").get(d);
      return typeof e == "string" ? e : null;
    }
    function T(e) {
      r("WAWebUserPrefsStore").set(d, e);
    }
    function D() {
      return r("WAWebUserPrefsStore").get(m) === !0;
    }
    function x(e) {
      r("WAWebUserPrefsStore").set(m, e);
    }
    function $() {
      var e = P();
      return typeof e == "number" ? e : null;
    }
    function P() {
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
    function N(e) {
      r("WAWebUserPrefsStore").set(p, e);
    }
    function M() {
      var e = r("WAWebUserPrefsStore").get(_);
      return typeof e == "string" ? e : null;
    }
    function w() {
      var e = r("WAWebUserPrefsStore").get(f);
      return typeof e == "number" ? e : null;
    }
    function A(e) {
      r("WAWebUserPrefsStore").set(f, e);
    }
    function F() {
      var e = r("WAWebUserPrefsStore").get(g);
      return typeof e == "string" && e !== "" ? e : null;
    }
    function O(e) {
      r("WAWebUserPrefsStore").set(g, e);
    }
    function B() {
      var e = r("WAWebUserPrefsStore").get(h);
      return typeof e == "string" ? e : null;
    }
    function W(e) {
      r("WAWebUserPrefsStore").set(h, e);
    }
    var q = null;
    function U() {
      return q;
    }
    function V(e) {
      q = e;
    }
    function H() {
      q = null;
    }
    var G = null;
    function z() {
      return G;
    }
    function j(e) {
      G = e;
    }
    function K() {
      G = null;
    }
    function Q() {
      var e = r("WAWebUserPrefsStore").get(y);
      return typeof e == "number" ? e : null;
    }
    function X(e) {
      r("WAWebUserPrefsStore").set(y, e);
    }
    function Y() {
      var e = r("WAWebUserPrefsStore").get(C);
      return e == null ||
        typeof e != "object" ||
        typeof e.ms != "number" ||
        typeof e.at != "number"
        ? null
        : { ms: e.ms, at: e.at };
    }
    function J(e) {
      var t = { ms: Math.round(e), at: o("WATimeUtils").unixTime() };
      r("WAWebUserPrefsStore").set(C, t);
    }
    ((l.SCTP_PREWARM_FAILED_MS = b),
      (l.getCallsTabLastSeenTimestamp = v),
      (l.setCallsTabLastSeenTimestamp = S),
      (l.getSelectedAudioInputDevice = R),
      (l.setSelectedAudioInputDevice = L),
      (l.getSelectedAudioOutputDevice = E),
      (l.setSelectedAudioOutputDevice = k),
      (l.getSelectedVideoInputDevice = I),
      (l.setSelectedVideoInputDevice = T),
      (l.getVideoEffectsEnabled = D),
      (l.setVideoEffectsEnabled = x),
      (l.getVideoEffectsOnMsSinceKeptChoice = $),
      (l.setVideoEffectsOnMsSinceKeptChoice = N),
      (l.getBackgroundBlurLevelPreference = M),
      (l.getBackgroundBlurStrengthPreference = w),
      (l.setBackgroundBlurStrengthPreference = A),
      (l.getBackgroundImagePreference = F),
      (l.setBackgroundImagePreference = O),
      (l.getBackgroundColorPreference = B),
      (l.setBackgroundColorPreference = W),
      (l.getLandingPageVideoDeviceId = U),
      (l.setLandingPageVideoDeviceId = V),
      (l.clearLandingPageVideoDeviceId = H),
      (l.getLandingPageColorIndex = z),
      (l.saveLandingPageColorIndex = j),
      (l.clearLandingPageColorIndex = K),
      (l.getLastCallRatingTime = Q),
      (l.setLastCallRatingTime = X),
      (l.getSctpPrewarmSlowRecord = Y),
      (l.markSctpPrewarmSlow = J));
  },
  98,
);
