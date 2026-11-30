__d(
  "AdsDirectDealsDataManager",
  [
    "AdsAPITargetFields",
    "AdsDirectDealsDealsByAdAccountLoadedDataAction",
    "AdsDirectDealsDetailsLoadedDataAction",
    "AdsGraphAPI",
    "observeRuntimeType",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      r("observeRuntimeType")(
        e,
        "AdsDirectDealsDataManager.convertFromApiData.apiData",
      );
      var t = [];
      return (
        e.forEach(function (e) {
          return t.push(s(e));
        }),
        t
      );
    }
    function s(e) {
      r("observeRuntimeType")(
        e,
        "AdsDirectDealsDataManager.convertDealDetails.responseData",
      );
      var t = {
        id: e.id,
        adBreaksEnabled: e.adbreaks_enabled,
        app: e.app,
        advertiser: e.advertiser,
        advertiserPageID: e.advertiserPageID,
        cpeAmount: e.cpe_amount,
        cpeCurrency: e.cpe_currency,
        endTime: e.end_time,
        lifetimeBudget: e.lifetime_budget_amount,
        budgetCurrency: e.lifetime_budget_currency,
        lifetimeImpressions: e.lifetime_impressions,
        name: e.name,
        pricedBy: e.priced_by,
        startTime: e.start_time,
        status: e.status,
        targeting: e.targeting,
      };
      return (
        (t.targeting[r("AdsAPITargetFields").FB_DEAL_ID] = t.id),
        (t.photo = t.app && t.app.logo_url),
        (t.publisherName = e.publisher_name ? e.publisher_name : ""),
        delete t.targeting.page_types,
        t
      );
    }
    var u = (function () {
        function t() {}
        var n = t.prototype;
        return (
          (n.getAvailableDeals = function (n) {
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .adaccount(n)
                .edge("direct_deals")
                .get({ limit: 200, status: 1 })
                .then(function (t) {
                  r("AdsDirectDealsDealsByAdAccountLoadedDataAction").dispatch(
                    { adAccountID: n, deals: e(t.data) },
                    {
                      line: "124",
                      module: "AdsDirectDealsDataManager.js",
                      moduleID: i.id,
                    },
                  );
                }),
            );
          }),
          (n.getDealDetails = function (t) {
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .object("direct_deals", t)
                .get()
                .then(function (e) {
                  return r("AdsDirectDealsDetailsLoadedDataAction").dispatch(
                    { dealID: t, deal: s(e) },
                    {
                      line: "138",
                      module: "AdsDirectDealsDataManager.js",
                      moduleID: i.id,
                    },
                  );
                }),
            );
          }),
          t
        );
      })(),
      c = new u();
    l.default = c;
  },
  98,
);
