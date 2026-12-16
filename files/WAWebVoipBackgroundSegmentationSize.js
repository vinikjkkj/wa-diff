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
    function d(t, n) {
      n === void 0 && (n = e);
      var r = l.includes(n) ? n : e,
        o = [];
      for (var a of l)
        if (!(a > r)) {
          var i = t(a);
          if (i == null) return { kind: "no_time", shortSide: a };
          if ((o.push({ ms: i, shortSide: a }), i <= s))
            return { kind: "size", fullSizeMs: m(o), modelMs: i, shortSide: a };
        }
      return { kind: "too_slow", times: o };
    }
    function m(t) {
      var n = t[0];
      return (n == null ? void 0 : n.shortSide) === e ? n.ms : null;
    }
    function p(e) {
      var t;
      return (t = l.find(function (t) {
        return t < e;
      })) != null
        ? t
        : null;
    }
    function _(e) {
      return typeof e == "number" && l.includes(e);
    }
    function f(t, n, r) {
      if (t >= e) return 0;
      var o = Math.min(n, r) / t;
      return o < u ? 0 : Math.min(Math.round(o / 2), c);
    }
    function g(t, n, r) {
      if (t == null) return "unknown";
      var o = t.toFixed(1) + " ms";
      if (n == null || n === e) return o;
      var a = r != null ? ", " + r.toFixed(1) + " ms at full size" : "";
      return o + " at " + n + " px" + a;
    }
    function h(e) {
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
      (i.getFullSizeTime = m),
      (i.getNextSmallerSegmentationSize = p),
      (i.isValidSegmentationSize = _),
      (i.getModelInputBoxTaps = f),
      (i.describeModelTime = g),
      (i.describeSegmentationTimes = h));
  },
  66,
);
