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
      var o = t.screenName,
        a = f();
      !r ||
        t.targetTrackingId !== e ||
        o == null ||
        n == null ||
        a == null ||
        (s = { screenName: o, surfaceId: n, sessionId: a });
    }
    function m(e) {
      var t = o("WAWebPathfinderScreenName").getEditingScreenName(),
        n = s;
      return e != null ||
        n == null ||
        !p(n.surfaceId) ||
        n.sessionId !== f() ||
        _(t) ||
        _(n.screenName)
        ? t
        : n.screenName;
    }
    function p(e) {
      var t = o("WAWebPathfinderTopSurface").getTopSurfaceId();
      return (
        t != null &&
        t !== e &&
        o("WAWebPathfinderTopSurface").isSurfaceVisible(e)
      );
    }
    function _(e) {
      return (
        e == null ||
        o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e) ||
        o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e) != null ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e) != null
      );
    }
    function f() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    ((l.beginEditStart = u),
      (l.clearEditStart = c),
      (l.recordEditStart = d),
      (l.getEditingEndScreenName = m));
  },
  98,
);
