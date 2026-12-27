__d(
  "SignalsConversionsAPIAdsManagerLogger",
  ["AdsAccountStore", "SignalsLogging"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e,
        t = r("AdsAccountStore").getSelectedAccount().getValue();
      return {
        ad_account_id: t == null ? void 0 : t.account_id,
        business_id: t == null || (e = t.business) == null ? void 0 : e.id,
        data_source_id: null,
        event_name: null,
        partner: null,
      };
    }
    var s = new (r("SignalsLogging"))()
        .namespace("ADS_SIGNALS")
        .scope("ADS_MANAGER")
        .withConversionsApiContextExtraData(e),
      u = s;
    l.default = u;
  },
  98,
);
