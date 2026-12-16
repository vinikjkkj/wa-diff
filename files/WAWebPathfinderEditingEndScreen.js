__d(
  "WAWebPathfinderEditingEndScreen",
  [
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderScreenName",
    "WAWebPathfinderTopSurface",
    "WAWebUnifiedSession",
  ],
  function (t, n, r, o, a, i, l) {
    var e = null,
      s = null;
    function u(t) {
      ((e = t), (s = null));
    }
    function c() {
      ((e = null), (s = null));
    }
    function d(t, n, r) {
      r && t.targetTrackingId === e && (s = m(t.screenName, n, h()));
    }
    function m(e, t, n) {
      return e != null && t != null && n != null
        ? { screenName: e, surfaceId: t, sessionId: n }
        : null;
    }
    function p(e) {
      return _(s, e);
    }
    function _(e, t) {
      var n = o("WAWebPathfinderScreenName").getEditingScreenName();
      return t != null ||
        e == null ||
        !f(e.surfaceId) ||
        e.sessionId !== h() ||
        g(n) ||
        g(e.screenName)
        ? n
        : e.screenName;
    }
    function f(e) {
      var t = o("WAWebPathfinderTopSurface").getTopSurfaceId();
      return (
        t != null &&
        t !== e &&
        o("WAWebPathfinderTopSurface").isSurfaceVisible(e)
      );
    }
    function g(e) {
      return (
        e == null ||
        o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e) ||
        o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e) != null ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e) != null
      );
    }
    function h() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    ((l.beginEditStart = u),
      (l.clearEditStart = c),
      (l.recordEditStart = d),
      (l.stampScreen = m),
      (l.getEditingEndScreenName = p),
      (l.getCoveredScreenName = _));
  },
  98,
);
