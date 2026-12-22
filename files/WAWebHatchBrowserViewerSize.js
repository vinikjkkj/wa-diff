__d(
  "WAWebHatchBrowserViewerSize",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, n) {
      var r = Math.round(e * n),
        o = Math.round(t * n);
      return l(r) && l(o) && l(n)
        ? { devicePixelRatio: n, height: o, width: r }
        : null;
    }
    function l(e) {
      return Number.isFinite(e) && e > 0;
    }
    i.browserViewerSize = e;
  },
  66,
);
