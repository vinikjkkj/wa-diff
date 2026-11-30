__d(
  "AdsGenericFilterStoreUtil",
  [
    "AdsApplicationUtils",
    "AdsCurrencyFormatter",
    "DateTime",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = Math.round(
      r("DateTime").localNow().addYears(10).getUnixTimestamp() / 1e3,
    );
    function s(e, t) {
      var n = parseInt(String(t), 10);
      return isNaN(n)
        ? ""
        : o("AdsCurrencyFormatter").formatCurrencyWithNumberDelimiters(e, n);
    }
    function u(e) {
      return e + "%";
    }
    function c(e) {
      var t = parseFloat(String(e));
      return isNaN(t) ? "" : t + "";
    }
    function d(e, t) {
      var n = p(+t),
        o = new (r("DateTime"))(n, e);
      return o.format("g:ia F jS, Y");
    }
    function m(e, t) {
      return "" + o("AdsCurrencyFormatter").parseCurrency(e, t);
    }
    function p(t) {
      return o("AdsApplicationUtils").isFAME() && t > e
        ? Math.round(t / 1e3)
        : t;
    }
    function _(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsGenericFilterStoreUtil.specializeFieldConfigForAccount.config",
      ),
        e.valueParser === "parseCurrency" &&
          (e.valueParser = function (e) {
            return m(t.currency, e);
          }),
        e.valueRenderer === "formatCurrency" &&
          (e.valueRenderer = function (e) {
            return s(t.currency, e);
          }),
        e.valueRenderer === "formatPercentage" &&
          (e.valueRenderer = function (e) {
            return u(e);
          }),
        e.valueParser === "parsePercentage" &&
          (e.valueParser = function (e) {
            return c(e);
          }),
        e.valueRenderer === "getDateTimeFormatted" &&
          (e.valueRenderer = function (e) {
            return d(t.timezoneID, e);
          }));
    }
    ((l.getDateTimeFormatted = d), (l.specializeFieldConfigForAccount = _));
  },
  98,
);
