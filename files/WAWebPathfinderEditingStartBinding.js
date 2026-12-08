__d(
  "WAWebPathfinderEditingStartBinding",
  [
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderLogger",
    "WAWebPathfinderScreenName",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 300,
      s = 50,
      u = "hold-opened-while-binding",
      c = '[contenteditable]:not([contenteditable="false"])',
      d = -1 / 0,
      m = null,
      p = -1 / 0,
      _ = null,
      f = 0,
      g = null,
      h = null;
    function y(e) {
      e.key === "Tab" && (p = e.timeStamp);
    }
    function C(e) {
      d = e.timeStamp;
      var t = k(e.target);
      m = t != null ? new WeakRef(t) : null;
    }
    function b(t, n) {
      var r,
        o =
          n - p <= e ||
          (t != null &&
            ((r = m) == null ? void 0 : r.deref()) === t &&
            n - d <= e);
      return ((p = -1 / 0), (m = null), o);
    }
    function v(e, t) {
      (S(), (_ = e), (f = I()), (h = t), (g = window.setTimeout(S, s)));
    }
    function S() {
      var e = _;
      if (e != null) {
        E();
        var t = o("WAWebPathfinderScreenName").getEditingScreenName();
        if (e.heldBackSurface == null) {
          var n = T(t);
          ((e.heldBackSurface = n),
            n != null &&
              e.targetTrackingId != null &&
              (h == null || h(e.targetTrackingId, n)));
        }
        ((e.screenName = t), o("WAWebPathfinderLogger").emitPathfinderEvent(e));
      }
    }
    function R() {
      (S(), (m = null), (p = -1 / 0));
    }
    function L() {
      var e,
        t = (e = _) == null ? void 0 : e.targetTrackingId;
      return (E(), t);
    }
    function E() {
      (window.clearTimeout(g != null ? g : void 0), (_ = null));
    }
    function k(e) {
      return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement
        ? e
        : e instanceof Element
          ? e.closest(c)
          : null;
    }
    function I() {
      return (
        o("WAWebPathfinderHeldBackSurface").getHeldBackEntryToken() +
        o("WAWebPathfinderHeldBackScreen").getHeldStepCount()
      );
    }
    function T(e) {
      var t, n, r, a;
      return (t =
        (n =
          (r =
            (a = o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e)
              ? e
              : null) != null
              ? a
              : o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e)) !=
          null
            ? r
            : o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e)) !=
        null
          ? n
          : I() !== f
            ? u
            : null) != null
        ? t
        : o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface();
    }
    ((l.noteFocusKey = y),
      (l.noteFocusPress = C),
      (l.isUserFocus = b),
      (l.deferEditingStart = v),
      (l.flushPendingEditingStart = S),
      (l.disposeEditingStartBinding = R),
      (l.discardPendingEditingStart = L));
  },
  98,
);
