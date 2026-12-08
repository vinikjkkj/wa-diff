__d(
  "WAWebPathfinderHeldBackScreen",
  ["WALogger", "WAWebPathfinderHeldBackSurface"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "unknown",
      u = null,
      c = !1,
      d = [],
      m = 64,
      p = -1,
      _ = 0;
    function f(e, t) {
      var n =
          e === s
            ? o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface()
            : o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e),
        r = n != null ? n : t,
        a = n != null;
      u = r != null ? { name: e, verdict: r, fromOpenSurface: a } : null;
    }
    function g(e, t, n, r) {
      (h(r.sequence, t),
        r.realDestination !== t && h(r.sequence, r.realDestination));
    }
    function h(e, t) {
      var n = v(t);
      if (
        (n != null && (d.push({ sequence: e, screenName: t, verdict: n }), _++),
        d.length > m)
      ) {
        var r, o;
        p = (r = (o = d.shift()) == null ? void 0 : o.sequence) != null ? r : p;
      }
    }
    function y() {
      return _;
    }
    function C(e, t) {
      if (e.firstSequence <= p)
        return o("WAWebPathfinderHeldBackSurface").HeldBackSurface.SCREEN_LOCK;
      for (var n of d)
        if (
          n.sequence >= e.firstSequence &&
          n.sequence <= e.sequence &&
          n.screenName === t
        )
          return n.verdict;
      return o("WAWebPathfinderHeldBackSurface").getHoldEndedSince(
        t === s ? null : t,
        e.firstNavigatedAtPerfMs,
      );
    }
    function b(e) {
      var t = d.findIndex(function (t) {
        return t.sequence > e.sequence;
      });
      d.splice(0, t === -1 ? d.length : t);
    }
    function v(t) {
      try {
        return t === s
          ? o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface()
          : o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(t);
      } catch (t) {
        return (
          c ||
            ((c = !0),
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] held-back verdict unreadable at a step: ",
                    "",
                  ])),
                t instanceof Error ? t.name : typeof t,
              )
              .sendLogs("pathfinder-step-verdict-unreadable")),
          o("WAWebPathfinderHeldBackSurface").HeldBackSurface.SCREEN_LOCK
        );
      }
    }
    function S(e) {
      return u != null && u.name === e ? u.verdict : void 0;
    }
    function R(e) {
      var t;
      if (!(e == null || e === s)) {
        var n = S(e);
        return n != null &&
          ((t = u) == null ? void 0 : t.fromOpenSurface) === !0 &&
          !o("WAWebPathfinderHeldBackSurface").isScreenClaimedByOpenSurface(e)
          ? n
          : void 0;
      }
    }
    function L(e) {
      var t;
      return e === s
        ? void 0
        : (t = o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e)) !=
            null
          ? t
          : void 0;
    }
    function E(e, t) {
      var n,
        r = L(t);
      if (!(e === t && r == null)) return (n = S(e)) != null ? n : r;
    }
    function k(e, t) {
      if (t != null) {
        if (e === "BACKGROUND") return S(t);
        t === s && f(t);
      }
    }
    ((l.UNNAMED_SCREEN = s),
      (l.noteEnteredScreen = f),
      (l.captureNavigationStep = g),
      (l.getHeldStepCount = y),
      (l.getOccurrenceVerdict = C),
      (l.settleNavigationDelivery = b),
      (l.leavingVerdict = S),
      (l.claimedLeavingVerdict = R),
      (l.enteringVerdict = L),
      (l.getNavigationVerdict = E),
      (l.getLifecycleHeldBackVerdict = k));
  },
  98,
);
