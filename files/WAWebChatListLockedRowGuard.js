__d(
  "WAWebChatListLockedRowGuard",
  [],
  function (t, n, r, o, a, i) {
    function e() {
      var e = new WeakMap();
      return {
        filterUnlockedRows: function (n) {
          if (!n.some(l)) return n;
          var t = n.filter(l),
            r = e.get(n);
          if (r != null && s(r.lockedRows, t)) return r.unlockedRows;
          var o = n.filter(function (e) {
            return !l(e);
          });
          return (e.set(n, { lockedRows: t, unlockedRows: o }), o);
        },
        getComparisonRows: function (t, n) {
          return t != null ? t : n;
        },
      };
    }
    function l(e) {
      return e.chat.isLocked === !0;
    }
    function s(e, t) {
      return (
        e.length === t.length &&
        e.every(function (e, n) {
          return e === t[n];
        })
      );
    }
    i.createLockedRowGuard = e;
  },
  66,
);
