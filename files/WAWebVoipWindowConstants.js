__d(
  "WAWebVoipWindowConstants",
  [
    "WAWebCallCollection",
    "WAWebEventEmitter",
    "WAWebVoipWindowConstants.stylex.const",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 280,
      s = 280,
      u = 200,
      c = 820,
      d = 560,
      m = 680,
      p = !1,
      _ = c,
      f = new (r("WAWebEventEmitter"))();
    function g(e, t) {
      (t === void 0 && (t = c), (p = e), (_ = t), f.trigger("change", e));
    }
    var h = !1,
      y = new (r("WAWebEventEmitter"))();
    function C(e) {
      e !== h && ((h = e), y.trigger("change", e));
    }
    function b() {
      return h;
    }
    function v(e) {
      var t = e.isCallInExternalPlayer,
        n = e.isInlineMiniPlayer,
        r = e.isVideoCall,
        o = e.miniPlayerWidth;
      return n && r && !t && o != null && o >= m;
    }
    function S() {
      var e = r("WAWebCallCollection").activeCall;
      return (e == null ? void 0 : e.isGroup) === !0 &&
        (e == null ? void 0 : e.isVideo) !== !0
        ? u
        : s;
    }
    function R() {
      return p ? _ : e;
    }
    ((l.MIN_WINDOW_WIDTH = e),
      (l.MIN_WINDOW_HEIGHT = s),
      (l.DRAWER_WIDTH = o(
        "WAWebVoipWindowConstants.stylex.const",
      ).drawerDimensions.width),
      (l.MIN_WINDOW_WIDTH_WITH_SIDEBAR = c),
      (l.MIN_WINDOW_WIDTH_WITH_SIDEBAR_BESIDE_ONE_TO_ONE = d),
      (l.MIN_MINI_PLAYER_WIDTH_WITH_SIDEBAR = m),
      (l.sidebarVisibilityEmitter = f),
      (l.setIsSidebarVisible = g),
      (l.speakerDominantTooSmallEmitter = y),
      (l.updateSpeakerDominantTooSmall = C),
      (l.getIsSpeakerDominantTooSmall = b),
      (l.canMiniPlayerDockEffectsDrawer = v),
      (l.getEffectiveMinWindowHeight = S),
      (l.getEffectiveMinWindowWidth = R));
  },
  98,
);
