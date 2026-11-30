__d(
  "AdsPlannerCurrencyConverter",
  ["invariant", "Currency"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function () {
        function e() {
          var e = this;
          ((this.getInCurrency = function (t, n, r) {
            if (n === r) return t;
            var a = e.$1.get(r),
              i = e.$1.get(n);
            (a && i) || s(0, 1135);
            var l = a / i;
            return Math.round(
              (l * t * o("Currency").getOffset(r)) / o("Currency").getOffset(n),
            );
          }),
            (this.$1 = new Map()));
        }
        var t = e.prototype;
        return (
          (t.setExchangeRates = function (t) {
            var e = this;
            Object.keys(t).forEach(function (n) {
              e.$1.set(n, t[n]);
            });
          }),
          e
        );
      })(),
      u = new e();
    l.default = u;
  },
  98,
);
