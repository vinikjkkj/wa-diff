__d(
  "adsSelectedAccountCurrencySelector",
  [
    "AdAccountIDConverter",
    "AdsAccountCurrencyData",
    "AdsAccountStore",
    "FBLogger",
    "adsChooseSelector",
    "adsCreateQueryFetcherSelector_EXPERIMENTAL",
    "adsCreateSelector",
    "adsSelectedAccountCurrencySelectorUtils",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccount,
          r("AdsAccountStore").getSelectedAccountID,
        ],
        function (t, n) {
          return (
            n != null && r("gkx")("13898"),
            o(
              "adsSelectedAccountCurrencySelectorUtils",
            ).adsSelectedAccountCurrency(t)
          );
        },
        { name: i.id + ".adsSelectedAccountCurrencyLegacySelector" },
      ),
      s = r("adsCreateSelector")(
        [
          r("adsCreateQueryFetcherSelector_EXPERIMENTAL")(
            o("AdsAccountCurrencyData").currencyQuery,
          ),
          r("AdsAccountStore").getSelectedAccountID,
        ],
        function (t, n) {
          if (n != null) {
            r("gkx")("13898");
            var e = r("gkx")("4321");
            try {
              return o("AdsAccountCurrencyData").readCurrency(
                t(o("AdsAccountCurrencyData").currencyQuery, {
                  adAccountRefID: o("AdAccountIDConverter").toActID(n),
                  includeCurrency: e,
                }).getValue(),
              );
            } catch (e) {
              r("FBLogger")("ads_manager_ui_platform")
                .catching(r("getErrorSafe")(e))
                .warn("Relay account-currency read failed");
              return;
            }
          }
        },
        { name: i.id + ".adsSelectedAccountCurrencyRelaySelector" },
      ),
      u = r("adsChooseSelector")(
        function () {
          return r("gkx")("4321");
        },
        s,
        e,
        !1,
        i.id + ".adsSelectedAccountCurrencySelector",
      ),
      c = u;
    l.default = c;
  },
  98,
);
