__d(
  "d3-old/core/round",
  [],
  function (t, n, r, o, a, i) {
    var e = function (t, n) {
      if (!n) return Math.round(t);
      var e = Math.pow(10, n);
      return Math.round(t * e) / e;
    };
    a.exports = e;
  },
  null,
);
