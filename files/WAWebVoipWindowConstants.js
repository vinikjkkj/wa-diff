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
      p = 900,
      _ = 1200,
      f = !1,
      g = c,
      h = !1,
      y = new (r("WAWebEventEmitter"))();
    function C(e, t) {
      (t === void 0 && (t = c), (f = e), (g = t), y.trigger("change", e));
    }
    function b(e) {
      ((h = e), y.trigger("change", e));
    }
    function v() {
      return h;
    }
    var S = !1,
      R = new (r("WAWebEventEmitter"))();
    function L(e) {
      e !== S && ((S = e), R.trigger("change", e));
    }
    function E() {
      return S;
    }
    function k(e) {
      var t = e.isCallInExternalPlayer,
        n = e.isInlineMiniPlayer,
        r = e.isVideoCall,
        o = e.miniPlayerWidth;
      return n && r && !t && o != null && o >= m;
    }
    function I() {
      var e = r("WAWebCallCollection").activeCall;
      return (e == null ? void 0 : e.isGroup) === !0 &&
        (e == null ? void 0 : e.isVideo) !== !0
        ? u
        : s;
    }
    function T() {
      return h ? p : f ? g : e;
    }
    function D(e, t, n, r, o) {
      return o ? t < r && e < n : e < r;
    }
    function x(e, t, n) {
      var r = e > 0 && t > 0 ? t / e : 1;
      return n * r >= p;
    }
    function $(e, t, n) {
      return Math.min(n, Math.max(_, P(e, t, n)));
    }
    function P(e, t, n) {
      var r = t > 1 ? e / (t - 1) : 1;
      return Math.min(n, Math.ceil(p * r));
    }
    ((l.MIN_WINDOW_WIDTH = e),
      (l.MIN_WINDOW_HEIGHT = s),
      (l.DRAWER_WIDTH = o(
        "WAWebVoipWindowConstants.stylex.const",
      ).drawerDimensions.width),
      (l.MIN_WINDOW_WIDTH_WITH_SIDEBAR = c),
      (l.MIN_WINDOW_WIDTH_WITH_SIDEBAR_BESIDE_ONE_TO_ONE = d),
      (l.MIN_MINI_PLAYER_WIDTH_WITH_SIDEBAR = m),
      (l.CHAT_PANEL_WIDTH = o(
        "WAWebVoipWindowConstants.stylex.const",
      ).chatPanelDimensions.width),
      (l.MIN_WINDOW_WIDTH_WITH_CHAT_PANEL = p),
      (l.CHAT_PANEL_TARGET_WINDOW_WIDTH = _),
      (l.sidebarVisibilityEmitter = y),
      (l.setIsSidebarVisible = C),
      (l.updateIsChatPanelVisible = b),
      (l.getIsChatPanelVisible = v),
      (l.speakerDominantTooSmallEmitter = R),
      (l.updateSpeakerDominantTooSmall = L),
      (l.getIsSpeakerDominantTooSmall = E),
      (l.canMiniPlayerDockEffectsDrawer = k),
      (l.getEffectiveMinWindowHeight = I),
      (l.getEffectiveMinWindowWidth = T),
      (l.isWindowWidthBelowMin = D),
      (l.canScreenFitChatPanel = x),
      (l.getChatPanelWindowWidth = $),
      (l.getChatPanelMinWindowWidth = P));
  },
  98,
);
