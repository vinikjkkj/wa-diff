__d(
  "d3-old/core/class",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      try {
        for (var n in t)
          Object.defineProperty(e.prototype, n, {
            value: t[n],
            enumerable: !1,
          });
      } catch (n) {
        e.prototype = t;
      }
    }
    i._class = e;
  },
  null,
);
