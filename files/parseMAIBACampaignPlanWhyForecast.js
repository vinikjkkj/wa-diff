__d(
  "parseMAIBACampaignPlanWhyForecast",
  ["CurrencyConfig", "MAIBACampaignPlanTypes", "objectHasOwn"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    function s(e) {
      return typeof e == "number" && Number.isSafeInteger(e) && e >= 0
        ? e
        : null;
    }
    function u(e) {
      return typeof e == "string" && e !== "" ? e : null;
    }
    function c(t) {
      var n = e(t);
      if (n != null) {
        var r = s(n.low),
          a = s(n.high),
          i = u(n.unit),
          l = o("MAIBACampaignPlanTypes").WHY_FORECAST_PERIODS.find(
            function (e) {
              return e === n.period;
            },
          );
        return r != null && a != null && r <= a && i != null && l
          ? { high: a, low: r, period: l, unit: i }
          : void 0;
      }
    }
    function d(t) {
      var n = e(t);
      if (n != null) {
        var o = s(n.amount_minor),
          a = u(n.currency_code),
          i =
            a != null &&
            r("objectHasOwn")(r("CurrencyConfig").allCurrenciesByCode, a),
          l = u(n.unit);
        if (!(o == null || o <= 0 || a == null || !i || l == null)) {
          var c = n.amount_low_minor !== void 0,
            d = n.amount_high_minor !== void 0;
          if (c || d) {
            var m = s(n.amount_low_minor),
              p = s(n.amount_high_minor);
            return m == null || p == null || m <= 0 || m > p
              ? void 0
              : {
                  amountHighMinor: p,
                  amountLowMinor: m,
                  amountMinor: o,
                  currencyCode: a,
                  unit: l,
                };
          }
          return { amountMinor: o, currencyCode: a, unit: l };
        }
      }
    }
    function m(t) {
      var n = e(t);
      if (n == null) return null;
      var r = c(n.results),
        o = d(n.cost);
      return r == null && o == null ? null : { cost: o, results: r };
    }
    l.default = m;
  },
  98,
);
