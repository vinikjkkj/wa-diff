__d(
  "WAWebEmojiPrefixSearch",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t, n) {
      var r = l(e, t);
      return function (o) {
        if (o.length > n) return [];
        for (
          var a = [], i = s(e, t, r, o);
          i < r.length && t(e[r[i]]).startsWith(o);
          i++
        )
          a.push(r[i]);
        return (
          a.sort(u),
          a.map(function (t) {
            return e[t];
          })
        );
      };
    }
    function l(e, t) {
      var n = e.map(function (e, t) {
        return t;
      });
      return (
        n.sort(function (n, r) {
          var o = t(e[n]),
            a = t(e[r]);
          return o === a ? n - r : o < a ? -1 : 1;
        }),
        Int32Array.from(n)
      );
    }
    function s(e, t, n, r) {
      for (var o = 0, a = n.length; o < a; ) {
        var i = Math.floor((o + a) / 2);
        t(e[n[i]]) < r ? (o = i + 1) : (a = i);
      }
      return o;
    }
    function u(e, t) {
      return e - t;
    }
    i.createPrefixSearch = e;
  },
  66,
);
