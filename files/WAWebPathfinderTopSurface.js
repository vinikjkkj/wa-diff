__d(
  "WAWebPathfinderTopSurface",
  [],
  function (t, n, r, o, a, i) {
    var e = null;
    function l(t) {
      e = t;
    }
    function s() {
      var t, n;
      return (t = (n = e) == null ? void 0 : n.topId()) != null ? t : null;
    }
    function u(t) {
      var n;
      return ((n = e) == null ? void 0 : n.isVisible(t)) === !0;
    }
    ((i.registerTopSurfaceReaders = l),
      (i.getTopSurfaceId = s),
      (i.isSurfaceVisible = u));
  },
  66,
);
