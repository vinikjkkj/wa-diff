__d(
  "d3-old/scale/polylinear",
  ["d3-old/core/bisect"],
  function (t, n, r, o, a, i) {
    function e(e, t, r, o) {
      var a = [],
        i = [],
        l = 0,
        s = Math.min(e.length, t.length) - 1;
      for (
        e[s] < e[0] && ((e = e.slice().reverse()), (t = t.slice().reverse()));
        ++l <= s;
      )
        (a.push(r(e[l - 1], e[l])), i.push(o(t[l - 1], t[l])));
      return function (t) {
        var r = n("d3-old/core/bisect")(e, t, 1, s) - 1;
        return i[r](a[r](t));
      };
    }
    i._polylinear = e;
  },
  null,
);
