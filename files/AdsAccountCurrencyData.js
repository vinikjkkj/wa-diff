__d(
  "AdsAccountCurrencyData",
  ["AdsAccountCurrencyDataQuery.graphql"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e !== void 0 ? e : (e = n("AdsAccountCurrencyDataQuery.graphql"));
    function u(e) {
      var t;
      return e == null ||
        (t = e.ad_account_ref) == null ||
        (t = t.ad_account) == null
        ? void 0
        : t.currency;
    }
    ((l.currencyQuery = s), (l.readCurrency = u));
  },
  98,
);
