__d(
  "WAWebPathfinderEditingStartBinding",
  [
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderLogger",
    "WAWebPathfinderScreenName",
    "WAWebPathfinderTopSurface",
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
      h = null,
      y = null;
    function C(e) {
      e.key === "Tab" && (p = e.timeStamp);
    }
    function b(e) {
      d = e.timeStamp;
      var t = I(e.target);
      m = t != null ? new WeakRef(t) : null;
    }
    function v(t, n) {
      var r,
        o =
          n - p <= e ||
          (t != null &&
            ((r = m) == null ? void 0 : r.deref()) === t &&
            n - d <= e);
      return ((p = -1 / 0), (m = null), o);
    }
    function S(e, t, n) {
      (R(),
        (_ = e),
        (f = T()),
        (h = t),
        (y = n),
        (g = window.setTimeout(R, s)));
    }
    function R() {
      var e = _;
      if (e != null) {
        k();
        var t = o("WAWebPathfinderScreenName").getEditingScreenName();
        if (e.heldBackSurface == null) {
          var n = D(t);
          ((e.heldBackSurface = n),
            n != null &&
              e.targetTrackingId != null &&
              (h == null || h(e.targetTrackingId, n)));
        }
        ((e.screenName = t),
          y == null ||
            y(
              e,
              o("WAWebPathfinderTopSurface").getTopSurfaceId(),
              o("WAWebPathfinderLogger").emitPathfinderEvent(e),
            ));
      }
    }
    function L() {
      (R(), (m = null), (p = -1 / 0));
    }
    function E() {
      var e,
        t = (e = _) == null ? void 0 : e.targetTrackingId;
      return (k(), t);
    }
    function k() {
      (window.clearTimeout(g != null ? g : void 0), (_ = null));
    }
    function I(e) {
      return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement
        ? e
        : e instanceof Element
          ? e.closest(c)
          : null;
    }
    function T() {
      return (
        o("WAWebPathfinderHeldBackSurface").getHeldBackEntryToken() +
        o("WAWebPathfinderHeldBackScreen").getHeldStepCount()
      );
    }
    function D(e) {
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
          : T() !== f
            ? u
            : null) != null
        ? t
        : o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface();
    }
    ((l.noteFocusKey = C),
      (l.noteFocusPress = b),
      (l.isUserFocus = v),
      (l.deferEditingStart = S),
      (l.flushPendingEditingStart = R),
      (l.disposeEditingStartBinding = L),
      (l.discardPendingEditingStart = E));
  },
  98,
);
