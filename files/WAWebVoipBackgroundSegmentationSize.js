__d(
  "WAWebVoipBackgroundSegmentationSize",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 138,
      l = [e, 112, 96],
      s = 25,
      u = 5.5,
      c = 8;
    function d(e) {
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
    function m(e) {
      var t;
      return (t = l.find(function (t) {
        return t < e;
      })) != null
        ? t
        : null;
    }
    function p(e) {
      return typeof e == "number" && l.includes(e);
    }
    function _(t, n, r) {
      if (t >= e) return 0;
      var o = Math.min(n, r) / t;
      return o < u ? 0 : Math.min(Math.round(o / 2), c);
    }
    function f(t, n, r) {
      if (t == null) return "unknown";
      var o = t.toFixed(1) + " ms";
      if (n == null || n === e) return o;
      var a = r != null ? ", " + r.toFixed(1) + " ms at full size" : "";
      return o + " at " + n + " px" + a;
    }
    function g(e) {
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
      (i.MAX_MODEL_INPUT_BOX_TAPS = c),
      (i.pickSegmentationSize = d),
      (i.getNextSmallerSegmentationSize = m),
      (i.isValidSegmentationSize = p),
      (i.getModelInputBoxTaps = _),
      (i.describeModelTime = f),
      (i.describeSegmentationTimes = g));
  },
  66,
);
