__d(
  "WAWebPathfinderBackIntent",
  [
    "WAWebPathfinderEditingStartBinding",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderUserTouch",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = '[data-testid="btn-closer-drawer"]',
      s = 500,
      u = new Set(["Alt", "Control", "Meta", "Shift"]),
      c = 229,
      d = null,
      m = !1;
    function p() {
      m = r("justknobx")._("8535") && r("gkx")("30328");
    }
    function _(e) {
      (o("WAWebPathfinderEditingStartBinding").noteFocusKey(e),
        !u.has(e.key) &&
          (o("WAWebPathfinderUserTouch").noteTapCauseKey(),
          g() &&
            (e.key === "Escape" && !e.isComposing && e.keyCode !== c
              ? h(e.target)
              : (d = null))));
    }
    function f(t) {
      if (g()) {
        var n = t.target;
        n instanceof Element && n.closest(e) != null ? h(n) : (d = null);
      }
    }
    function g() {
      return m && r("justknobx")._("8535");
    }
    function h(e) {
      d = o("WAWebPathfinderHeldBackSurface").isInsideHeldBackElement(e)
        ? null
        : Date.now();
    }
    function y() {
      d = null;
    }
    function C(e) {
      var t = d;
      return t == null || e < t ? !1 : ((d = null), e - t <= s && g());
    }
    ((l.primeBackMarkingGroup = p),
      (l.handleBackKeyDown = _),
      (l.handleBackClick = f),
      (l.discardBackIntent = y),
      (l.consumeBackIntent = C));
  },
  98,
);
