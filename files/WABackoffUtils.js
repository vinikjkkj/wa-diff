__d(
  "WABackoffUtils",
  ["InsecureRandom", "WAPromiseDelays"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o) {
      o === void 0 && (o = 0.1);
      var a;
      return (
        e === 0 ? (a = n || 0) : (a = Math.pow(2, e)),
        Number.isFinite(t) && a > t && (a = t),
        typeof n == "number" && Number.isFinite(n) && a < n && (a = n),
        o && (a *= 1 + o * r("InsecureRandom").random()),
        a
      );
    }
    function s(t, n, r, a) {
      return (
        a === void 0 && (a = 0.1),
        o("WAPromiseDelays").delayMs(Math.floor(1e3 * e(t, n, r, a)))
      );
    }
    ((l.expBackoff = e), (l.expDelaySec = s));
  },
  98,
);
