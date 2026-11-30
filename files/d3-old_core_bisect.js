__d(
  "d3-old/core/bisect",
  [],
  function (t, n, r, o, a, i) {
    var e = function (t) {
        return {
          left: function (n, r, o, a) {
            for (
              var e = arguments.length < 3 ? 0 : o,
                i = arguments.length < 4 ? n.length : a;
              e < i;
            ) {
              var l = (e + i) >>> 1;
              t.call(n, n[l], l) < r ? (e = l + 1) : (i = l);
            }
            return e;
          },
          right: function (n, r, o, a) {
            for (
              var e = arguments.length < 3 ? 0 : o,
                i = arguments.length < 4 ? n.length : a;
              e < i;
            ) {
              var l = (e + i) >>> 1;
              r < t.call(n, n[l], l) ? (i = l) : (e = l + 1);
            }
            return e;
          },
        };
      },
      l = e(function (e) {
        return e;
      }),
      s = l.right;
    ((s.left = l.left), (s.right = s), (s.or = e), (a.exports = s));
  },
  null,
);
