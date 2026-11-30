__d(
  "d3-old/core/range",
  [],
  function (t, n, r, o, a, i) {
    var e = function (t, n, r) {
      if (
        (arguments.length < 3 &&
          ((r = 1), arguments.length < 2 && ((n = t), (t = 0))),
        (n - t) / r === 1 / 0)
      )
        throw new Error("infinite range");
      var e = [],
        o = l(Math.abs(r)),
        a = -1,
        i;
      if (((t *= o), (n *= o), (r *= o), r < 0))
        for (; (i = t + r * ++a) > n; ) e.push(i / o);
      else for (; (i = t + r * ++a) < n; ) e.push(i / o);
      return e;
    };
    function l(e) {
      for (var t = 1; (e * t) % 1; ) t *= 10;
      return t;
    }
    a.exports = e;
  },
  null,
);
