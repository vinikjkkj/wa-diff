__d(
  "WAWebGroupHistoryMessageCountOptions",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    var e = [100, 75, 50, 25],
      s = 50;
    function u(e) {
      var t = [],
        n = o("WAWebABProps").getABPropConfigValue(
          "group_history_message_count_limit",
        ),
        r = d(n);
      e <= n && t.push({ isAll: e < n, value: e });
      var a = r.reduce(function (t, n) {
        return (n < e && t.push({ isAll: !1, value: n }), t);
      }, t);
      return (a.length === 0 && e > 0 && a.push({ isAll: !0, value: e }), a);
    }
    function c(e, t) {
      return u(t).some(function (t) {
        return t.value === e;
      });
    }
    function d(t) {
      var n = Math.max.apply(Math, e),
        r = Math.max(0, Math.floor((t - n) / s)),
        o = Array.from({ length: r }, function (e, t) {
          return n + (r - t) * s;
        });
      return [].concat(
        o,
        e.filter(function (e) {
          return e <= t;
        }),
      );
    }
    ((l.getGroupHistoryMessageCountOptions = u),
      (l.isGroupHistoryMessageCountOption = c));
  },
  98,
);
