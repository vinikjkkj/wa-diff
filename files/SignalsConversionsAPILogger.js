__d(
  "SignalsConversionsAPILogger",
  ["SignalsLogging"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.adAccountID,
        n = e.businessID,
        o = e.dataSourceID,
        a = new (r("SignalsLogging"))()
          .namespace("ADS_SIGNALS")
          .withEventsManagerContextExtraData(function () {
            return {
              ad_account_id: t,
              business_id: n,
              data_source_id: o,
              data_source_type: "PIXEL",
            };
          });
      return a;
    }
    l.getConversionsAPILogger = e;
  },
  98,
);
