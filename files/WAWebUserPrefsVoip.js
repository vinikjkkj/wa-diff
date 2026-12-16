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
      _ = "video_effects_model_size",
      f = "background_blur_level",
      g = "background_blur_strength",
      h = "background_image",
      y = "background_color",
      C = "last_call_rating_time",
      b = "sctp_prewarm_slow",
      v = "webcodecs_capability",
      S = "chatlist_callback_dismissals",
      R = -1;
    function L() {
      var e = r("WAWebUserPrefsStore").get(s);
      return typeof e == "number" ? e : 0;
    }
    function E() {
      var e = o("WATimeUtils").unixTime();
      r("WAWebUserPrefsStore").set(s, e);
    }
    function k() {
      var e = r("WAWebUserPrefsStore").get(u);
      return typeof e == "string" ? e : null;
    }
    function I(e) {
      r("WAWebUserPrefsStore").set(u, e);
    }
    function T() {
      var e = r("WAWebUserPrefsStore").get(c);
      return typeof e == "string" ? e : null;
    }
    function D(e) {
      r("WAWebUserPrefsStore").set(c, e);
    }
    function x() {
      var e = r("WAWebUserPrefsStore").get(d);
      return typeof e == "string" ? e : null;
    }
    function $(e) {
      r("WAWebUserPrefsStore").set(d, e);
    }
    function P() {
      return r("WAWebUserPrefsStore").get(m) === !0;
    }
    function N(e) {
      r("WAWebUserPrefsStore").set(m, e);
    }
    function M() {
      var e = w();
      return typeof e == "number" ? e : null;
    }
    function w() {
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
    function A(e) {
      r("WAWebUserPrefsStore").set(p, e);
    }
    function F() {
      var e = r("WAWebUserPrefsStore").get(_);
      return e == null ||
        typeof e != "object" ||
        typeof e.shortSide != "number" ||
        typeof e.at != "number"
        ? null
        : { shortSide: e.shortSide, at: e.at };
    }
    function O(e) {
      var t = { shortSide: e, at: o("WATimeUtils").unixTime() };
      r("WAWebUserPrefsStore").set(_, t);
    }
    function B() {
      var e = r("WAWebUserPrefsStore").get(f);
      return typeof e == "string" ? e : null;
    }
    function W() {
      var e = r("WAWebUserPrefsStore").get(g);
      return typeof e == "number" ? e : null;
    }
    function q(e) {
      r("WAWebUserPrefsStore").set(g, e);
    }
    function U() {
      var e = r("WAWebUserPrefsStore").get(h);
      return typeof e == "string" && e !== "" ? e : null;
    }
    function V(e) {
      r("WAWebUserPrefsStore").set(h, e);
    }
    function H() {
      var e = r("WAWebUserPrefsStore").get(y);
      return typeof e == "string" ? e : null;
    }
    function G(e) {
      r("WAWebUserPrefsStore").set(y, e);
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
    var X = null;
    function Y() {
      return X;
    }
    function J(e) {
      X = e;
    }
    function Z() {
      X = null;
    }
    function ee() {
      var e = r("WAWebUserPrefsStore").get(C);
      return typeof e == "number" ? e : null;
    }
    function te(e) {
      r("WAWebUserPrefsStore").set(C, e);
    }
    function ne() {
      var e = r("WAWebUserPrefsStore").get(b);
      return e == null ||
        typeof e != "object" ||
        typeof e.ms != "number" ||
        typeof e.at != "number"
        ? null
        : { ms: e.ms, at: e.at };
    }
    function re(e) {
      var t = { ms: Math.round(e), at: o("WATimeUtils").unixTime() };
      r("WAWebUserPrefsStore").set(b, t);
    }
    function oe() {
      var e = r("WAWebUserPrefsStore").get(v);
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
            dec: se(e.dec),
            enc_cam: se(e.enc_cam),
            enc_ss: se(e.enc_ss),
          };
    }
    function ae(e) {
      r("WAWebUserPrefsStore").set(v, e);
    }
    function ie() {
      var e = r("WAWebUserPrefsStore").get(S);
      if (e == null || typeof e != "object" || Array.isArray(e)) return {};
      var t = {};
      for (var n of Object.entries(e)) {
        var o = n[0],
          a = n[1];
        typeof a == "number" && (t[o] = a);
      }
      return t;
    }
    function le(e) {
      r("WAWebUserPrefsStore").set(S, Object.keys(e).length > 0 ? e : null);
    }
    function se(e) {
      return e == null ||
        typeof e != "object" ||
        typeof e.ok != "boolean" ||
        typeof e.at != "number"
        ? null
        : { ok: e.ok, at: e.at };
    }
    ((l.SCTP_PREWARM_FAILED_MS = R),
      (l.getCallsTabLastSeenTimestamp = L),
      (l.setCallsTabLastSeenTimestamp = E),
      (l.getSelectedAudioInputDevice = k),
      (l.setSelectedAudioInputDevice = I),
      (l.getSelectedAudioOutputDevice = T),
      (l.setSelectedAudioOutputDevice = D),
      (l.getSelectedVideoInputDevice = x),
      (l.setSelectedVideoInputDevice = $),
      (l.getVideoEffectsEnabled = P),
      (l.setVideoEffectsEnabled = N),
      (l.getVideoEffectsOnMsSinceKeptChoice = M),
      (l.setVideoEffectsOnMsSinceKeptChoice = A),
      (l.getVideoEffectsModelSizeRecord = F),
      (l.setVideoEffectsModelSizeRecord = O),
      (l.getBackgroundBlurLevelPreference = B),
      (l.getBackgroundBlurStrengthPreference = W),
      (l.setBackgroundBlurStrengthPreference = q),
      (l.getBackgroundImagePreference = U),
      (l.setBackgroundImagePreference = V),
      (l.getBackgroundColorPreference = H),
      (l.setBackgroundColorPreference = G),
      (l.getLandingPageVideoDeviceId = j),
      (l.setLandingPageVideoDeviceId = K),
      (l.clearLandingPageVideoDeviceId = Q),
      (l.getLandingPageColorIndex = Y),
      (l.saveLandingPageColorIndex = J),
      (l.clearLandingPageColorIndex = Z),
      (l.getLastCallRatingTime = ee),
      (l.setLastCallRatingTime = te),
      (l.getSctpPrewarmSlowRecord = ne),
      (l.markSctpPrewarmSlow = re),
      (l.getWebCodecsCapabilityRecord = oe),
      (l.setWebCodecsCapabilityRecord = ae),
      (l.getChatlistCallbackDismissals = ie),
      (l.saveChatlistCallbackDismissals = le));
  },
  98,
);
