__d(
  "memoizeWithArgsCapped",
  ["nullthrows"],
  function (t, n, r, o, a, i, l) {
    var e = 1e3;
    function s(t, n, o) {
      var a = o != null ? o : e,
        i,
        l = !1;
      return function () {
        if (l) {
          var e = t.apply(void 0, arguments);
          return e;
        }
        if ((i || (i = new Map()), i.size > a)) {
          ((l = !0), (i = null));
          var o = t.apply(void 0, arguments);
          return o;
        }
        var s = i,
          u = n.apply(void 0, arguments);
        s.has(u) || s.set(u, t.apply(void 0, arguments));
        var c = r("nullthrows")(s.get(u));
        return c;
      };
    }
    l.default = s;
  },
  98,
);
