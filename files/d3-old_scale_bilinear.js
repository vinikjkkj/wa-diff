__d(
  "d3-old/scale/bilinear",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t, n, r) {
      var o = n(e[0], e[1]),
        a = r(t[0], t[1]);
      return function (e) {
        return a(o(e));
      };
    }
    i._bilinear = e;
  },
  null,
);
