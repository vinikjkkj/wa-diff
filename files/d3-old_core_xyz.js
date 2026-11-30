__d(
  "d3-old/core/xyz",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      return e > 0.008856 ? Math.pow(e, 1 / 3) : 7.787037 * e + 4 / 29;
    }
    function l(e) {
      return Math.round(
        255 * (e <= 0.00304 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055),
      );
    }
    ((i._lab = e), (i._rgb = l));
  },
  null,
);
