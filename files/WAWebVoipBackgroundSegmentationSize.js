__d(
  "WAWebVoipBackgroundSegmentationSize",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 138,
      l = [e, 112, 96],
      s = 25;
    function u(e) {
      var t = [];
      for (var n of l) {
        var r = e(n);
        if (r == null) return { kind: "no_time", shortSide: n };
        if ((t.push({ ms: r, shortSide: n }), r <= s))
          return {
            kind: "size",
            fullSizeMs: t[0].ms,
            modelMs: r,
            shortSide: n,
          };
      }
      return { kind: "too_slow", times: t };
    }
    function c(e) {
      return e
        .map(function (e) {
          var t = e.ms,
            n = e.shortSide;
          return t.toFixed(1) + " ms at " + n + " px";
        })
        .join(", ");
    }
    ((i.FULL_SHORT_SIDE = e),
      (i.MAX_WARM_UP_MS = s),
      (i.pickSegmentationSize = u),
      (i.describeSegmentationTimes = c));
  },
  66,
);
