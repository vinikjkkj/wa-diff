__d(
  "WAWebInsetPanesGatingUtils",
  ["cr:23046", "gkx"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        (n("cr:23046") == null
          ? void 0
          : n("cr:23046").isWindowsHybridEnabled()) !== !0 && r("gkx")("30954")
      );
    }
    function s() {
      return e() ? { allowRotateFocusEscape: !0, escapable: !1 } : {};
    }
    ((l.isInsetPanesEnabled = e), (l.getNavTabDrawerOptions = s));
  },
  98,
);
