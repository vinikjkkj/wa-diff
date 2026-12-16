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
      p = 1012,
      _ = 1200;
    function f(e) {
      return e == null
        ? o("WAWebVoipWindowConstants.stylex.const").chatPanelDimensions.width
        : "clamp(" +
            M +
            "px, calc(100% - " +
            o("WAWebVoipWindowConstants.stylex.const").drawerDimensions
              .minContentWidth +
            "), " +
            e +
            "px)";
    }
    function g(e) {
      return e == null
        ? "max(" +
            o("WAWebVoipWindowConstants.stylex.const").drawerDimensions
              .minContentWidth +
            ", calc(100% - " +
            o("WAWebVoipWindowConstants.stylex.const").chatPanelDimensions
              .width +
            "))"
        : "max(" +
            o("WAWebVoipWindowConstants.stylex.const").drawerDimensions
              .minContentWidth +
            ", calc(100% - " +
            f(e) +
            "))";
    }
    var h = !1,
      y = c,
      C = !1,
      b = new (r("WAWebEventEmitter"))();
    function v(e, t) {
      (t === void 0 && (t = c), (h = e), (y = t), b.trigger("change", e));
    }
    function S(e) {
      ((C = e), b.trigger("change", e));
    }
    function R() {
      return C;
    }
    var L = !1,
      E = new (r("WAWebEventEmitter"))();
    function k(e) {
      e !== L && ((L = e), E.trigger("change", e));
    }
    function I() {
      return L;
    }
    function T(e) {
      var t = e.isCallInExternalPlayer,
        n = e.isInlineMiniPlayer,
        r = e.isVideoCall,
        o = e.miniPlayerWidth;
      return n && r && !t && o != null && o >= m;
    }
    function D() {
      var e = r("WAWebCallCollection").activeCall;
      return (e == null ? void 0 : e.isGroup) === !0 &&
        (e == null ? void 0 : e.isVideo) !== !0
        ? u
        : s;
    }
    function x() {
      return C ? p : h ? y : e;
    }
    function $(e, t, n, r, o) {
      return o ? t < r && e < n : e < r;
    }
    function P(e, t, n) {
      var r = e > 0 && t > 0 ? t / e : 1;
      return n * r >= p;
    }
    function N(e, t, n) {
      return Math.min(n, Math.max(_, W(e, t, n)));
    }
    var M = 472,
      w = 0.3;
    function A(e, t) {
      var n = p - M;
      return Math.min(e, Math.max(M, t - n));
    }
    function F(e, t) {
      return Math.max(p - M, e - t);
    }
    function O(e, t, n) {
      var r = e > 0 ? t / e : 1,
        o = Math.round(Math.max(M, w * N(e, t, n) * r)),
        a = Math.max(p, t + o),
        i = Math.min(n, Math.ceil(e + (a - t) / r));
      return { panelWidth: o, windowWidth: i };
    }
    function B(e, t, n) {
      var r = t > 1 ? e / (t - 1) : 1;
      return Math.ceil(n * r);
    }
    function W(e, t, n) {
      return Math.min(n, B(e, t, p));
    }
    function q(e, t, n, r) {
      return Math.min(n, Math.max(r, B(e, t, r)));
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
      (l.getChatPanelWidth = f),
      (l.getWidthBesideChatPanel = g),
      (l.sidebarVisibilityEmitter = b),
      (l.setIsSidebarVisible = v),
      (l.updateIsChatPanelVisible = S),
      (l.getIsChatPanelVisible = R),
      (l.speakerDominantTooSmallEmitter = E),
      (l.updateSpeakerDominantTooSmall = k),
      (l.getIsSpeakerDominantTooSmall = I),
      (l.canMiniPlayerDockEffectsDrawer = T),
      (l.getEffectiveMinWindowHeight = D),
      (l.getEffectiveMinWindowWidth = x),
      (l.isWindowWidthBelowMin = $),
      (l.canScreenFitChatPanel = P),
      (l.getChatPanelWindowWidth = N),
      (l.getChatPanelSlotWidth = A),
      (l.getChatPanelCallWidth = F),
      (l.getChatPanelExtendSize = O),
      (l.getChatPanelMinWindowWidth = W),
      (l.getSidebarWindowWidth = q));
  },
  98,
);
