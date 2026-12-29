__d(
  "createTransitionSelector",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { properties: { transitionProperty: "x6o7n8i", $$css: !0 } },
      s = {
        root: {
          "@media (prefers-reduced-motion: reduce)_transitionDuration":
            "x12w9bfk",
          $$css: !0,
        },
      };
    function u(e, t) {
      var n = t.direction,
        r = t.duration,
        o = t.preset,
        a = e[o][n];
      return { duration: r != null ? r : a.duration, timing: a.timing };
    }
    function c(t) {
      var n = t.styles,
        r = n.transition,
        o = r.transitionDurationStyles,
        a = r.transitionPresets,
        i = r.transitionTimingStyles;
      return function (n) {
        var t = "preset" in n ? u(a, n) : n,
          r = t.duration,
          l = t.timing,
          c = r === "extraShort" ? "fast" : r;
        return [o[c], e.properties, i[l], s.root];
      };
    }
    l.createTransitionSelector = c;
  },
  98,
);
