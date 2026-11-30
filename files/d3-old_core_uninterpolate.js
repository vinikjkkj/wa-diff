__d(
  "d3-old/core/uninterpolate",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      var n = +e,
        r = t - n ? 1 / (t - n) : 0;
      return function (e) {
        return (e - n) * r;
      };
    }
    function l(e, t) {
      var n = +e,
        r = t - n ? 1 / (t - n) : 0;
      return function (e) {
        return Math.max(0, Math.min(1, (e - n) * r));
      };
    }
    ((i._uninterpolateNumber = e), (i._uninterpolateClamp = l));
  },
  null,
);
