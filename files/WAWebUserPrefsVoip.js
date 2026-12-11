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
      v = "chatlist_callback_dismissals",
      S = -1;
    function R() {
      var e = r("WAWebUserPrefsStore").get(s);
      return typeof e == "number" ? e : 0;
    }
    function L() {
      var e = o("WATimeUtils").unixTime();
      r("WAWebUserPrefsStore").set(s, e);
    }
    function E() {
      var e = r("WAWebUserPrefsStore").get(u);
      return typeof e == "string" ? e : null;
    }
    function k(e) {
      r("WAWebUserPrefsStore").set(u, e);
    }
    function I() {
      var e = r("WAWebUserPrefsStore").get(c);
      return typeof e == "string" ? e : null;
    }
    function T(e) {
      r("WAWebUserPrefsStore").set(c, e);
    }
    function D() {
      var e = r("WAWebUserPrefsStore").get(d);
      return typeof e == "string" ? e : null;
    }
    function x(e) {
      r("WAWebUserPrefsStore").set(d, e);
    }
    function $() {
      return r("WAWebUserPrefsStore").get(m) === !0;
    }
    function P(e) {
      r("WAWebUserPrefsStore").set(m, e);
    }
    function N() {
      var e = M();
      return typeof e == "number" ? e : null;
    }
    function M() {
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
    function w(e) {
      r("WAWebUserPrefsStore").set(p, e);
    }
    function A() {
      var e = r("WAWebUserPrefsStore").get(_);
      return typeof e == "string" ? e : null;
    }
    function F() {
      var e = r("WAWebUserPrefsStore").get(f);
      return typeof e == "number" ? e : null;
    }
    function O(e) {
      r("WAWebUserPrefsStore").set(f, e);
    }
    function B() {
      var e = r("WAWebUserPrefsStore").get(g);
      return typeof e == "string" && e !== "" ? e : null;
    }
    function W(e) {
      r("WAWebUserPrefsStore").set(g, e);
    }
    function q() {
      var e = r("WAWebUserPrefsStore").get(h);
      return typeof e == "string" ? e : null;
    }
    function U(e) {
      r("WAWebUserPrefsStore").set(h, e);
    }
    var V = null;
    function H() {
      return V;
    }
    function G(e) {
      V = e;
    }
    function z() {
      V = null;
    }
    var j = null;
    function K() {
      return j;
    }
    function Q(e) {
      j = e;
    }
    function X() {
      j = null;
    }
    function Y() {
      var e = r("WAWebUserPrefsStore").get(y);
      return typeof e == "number" ? e : null;
    }
    function J(e) {
      r("WAWebUserPrefsStore").set(y, e);
    }
    function Z() {
      var e = r("WAWebUserPrefsStore").get(C);
      return e == null ||
        typeof e != "object" ||
        typeof e.ms != "number" ||
        typeof e.at != "number"
        ? null
        : { ms: e.ms, at: e.at };
    }
    function ee(e) {
      var t = { ms: Math.round(e), at: o("WATimeUtils").unixTime() };
      r("WAWebUserPrefsStore").set(C, t);
    }
    function te() {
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
            dec: ae(e.dec),
            enc_cam: ae(e.enc_cam),
            enc_ss: ae(e.enc_ss),
          };
    }
    function ne(e) {
      r("WAWebUserPrefsStore").set(b, e);
    }
    function re() {
      var e = r("WAWebUserPrefsStore").get(v);
      if (e == null || typeof e != "object" || Array.isArray(e)) return {};
      var t = {};
      for (var n of Object.entries(e)) {
        var o = n[0],
          a = n[1];
        typeof a == "number" && (t[o] = a);
      }
      return t;
    }
    function oe(e) {
      r("WAWebUserPrefsStore").set(v, Object.keys(e).length > 0 ? e : null);
    }
    function ae(e) {
      return e == null ||
        typeof e != "object" ||
        typeof e.ok != "boolean" ||
        typeof e.at != "number"
        ? null
        : { ok: e.ok, at: e.at };
    }
    ((l.SCTP_PREWARM_FAILED_MS = S),
      (l.getCallsTabLastSeenTimestamp = R),
      (l.setCallsTabLastSeenTimestamp = L),
      (l.getSelectedAudioInputDevice = E),
      (l.setSelectedAudioInputDevice = k),
      (l.getSelectedAudioOutputDevice = I),
      (l.setSelectedAudioOutputDevice = T),
      (l.getSelectedVideoInputDevice = D),
      (l.setSelectedVideoInputDevice = x),
      (l.getVideoEffectsEnabled = $),
      (l.setVideoEffectsEnabled = P),
      (l.getVideoEffectsOnMsSinceKeptChoice = N),
      (l.setVideoEffectsOnMsSinceKeptChoice = w),
      (l.getBackgroundBlurLevelPreference = A),
      (l.getBackgroundBlurStrengthPreference = F),
      (l.setBackgroundBlurStrengthPreference = O),
      (l.getBackgroundImagePreference = B),
      (l.setBackgroundImagePreference = W),
      (l.getBackgroundColorPreference = q),
      (l.setBackgroundColorPreference = U),
      (l.getLandingPageVideoDeviceId = H),
      (l.setLandingPageVideoDeviceId = G),
      (l.clearLandingPageVideoDeviceId = z),
      (l.getLandingPageColorIndex = K),
      (l.saveLandingPageColorIndex = Q),
      (l.clearLandingPageColorIndex = X),
      (l.getLastCallRatingTime = Y),
      (l.setLastCallRatingTime = J),
      (l.getSctpPrewarmSlowRecord = Z),
      (l.markSctpPrewarmSlow = ee),
      (l.getWebCodecsCapabilityRecord = te),
      (l.setWebCodecsCapabilityRecord = ne),
      (l.getChatlistCallbackDismissals = re),
      (l.saveChatlistCallbackDismissals = oe));
  },
  98,
);
