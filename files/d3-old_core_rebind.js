__d(
  "d3-old/core/rebind",
  [],
  function (t, n, r, o, a, i) {
    var e = function (t, n) {
      for (var e = 1, r = arguments.length, o; ++e < r; )
        t[(o = arguments[e])] = l(t, n, n[o]);
      return t;
    };
    function l(e, t, n) {
      return function () {
        var r = n.apply(t, arguments);
        return arguments.length ? e : r;
      };
    }
    a.exports = e;
  },
  null,
);
