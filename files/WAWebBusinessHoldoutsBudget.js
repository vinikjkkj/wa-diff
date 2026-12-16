__d(
  "WAWebBusinessHoldoutsBudget",
  ["$InternalEnum", "WATimeUtils", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored(["BudgetSpentAtMs"]),
      s = 20,
      u = 5,
      c = e.BudgetSpentAtMs,
      d = [],
      m = new Map();
    function p(e, t) {
      var n,
        a = Date.now(),
        i = ((n = h()) != null ? n : d).filter(function (e) {
          return e <= a && a - e < o("WATimeUtils").HOUR_MILLISECONDS;
        }),
        l = t === "prefetch" ? u : 0,
        m = s - l - i.length,
        p = e.slice(0, Math.max(m, 0));
      return (
        (d = [].concat(
          i,
          p.map(function () {
            return a;
          }),
        )),
        r("WAWebUserPrefsStore").setUser(c, d),
        p
      );
    }
    function _(e, t) {
      var n,
        r,
        a =
          ((n = (r = m.get(y(e, t))) == null ? void 0 : r.retryAtMs) != null
            ? n
            : 0) - Date.now();
      return a > 0 && a <= o("WATimeUtils").DAY_MILLISECONDS;
    }
    function f(e, t, n) {
      var r,
        a,
        i = y(e, t);
      if (n) {
        m.delete(i);
        return;
      }
      var l =
          ((r = (a = m.get(i)) == null ? void 0 : a.count) != null ? r : 0) + 1,
        s = Math.min(
          o("WATimeUtils").HOUR_MILLISECONDS * Math.pow(2, l - 1),
          o("WATimeUtils").DAY_MILLISECONDS,
        );
      m.set(i, { count: l, retryAtMs: Date.now() + s });
    }
    function g() {
      ((d = []), r("WAWebUserPrefsStore").setUser(c, null), m.clear());
    }
    function h() {
      var e = r("WAWebUserPrefsStore").getUser(c);
      return Array.isArray(e)
        ? e.filter(function (e) {
            return typeof e == "number";
          })
        : null;
    }
    function y(e, t) {
      return e + ":" + t.toString();
    }
    ((l.takeBusinessHoldoutsBudget = p),
      (l.isBusinessHoldoutBackedOff = _),
      (l.recordBusinessHoldoutFetch = f),
      (l.resetBusinessHoldoutsBudgetForTesting = g));
  },
  98,
);
