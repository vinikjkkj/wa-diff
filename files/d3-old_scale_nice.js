__d(
  "d3-old/scale/nice",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      var n = 0,
        r = e.length - 1,
        o = e[n],
        a = e[r],
        i;
      a < o && ((i = n), (n = r), (r = i), (i = o), (o = a), (a = i));
      var l = t(a - o);
      return (l && ((e[n] = l.floor(o)), (e[r] = l.ceil(a))), e);
    }
    function l() {
      return Math;
    }
    ((i._nice = e), (i._niceDefault = l));
  },
  null,
);
