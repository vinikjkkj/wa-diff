__d(
  "WAWebStatusMediaFit",
  ["WAWebStatusGatingUtils"],
  function (t, n, r, o, a, i, l) {
    var e = 0.6329113924050633,
      s = 1 / 8;
    function u(e, t) {
      var n = c(e / t);
      return n <= s &&
        o("WAWebStatusGatingUtils").isStatusViewerRefreshM1Enabled()
        ? "cover"
        : "contain";
    }
    function c(t) {
      return t < e ? 1 - t / e : 1 - e / t;
    }
    l.getStatusMediaFit = u;
  },
  98,
);
