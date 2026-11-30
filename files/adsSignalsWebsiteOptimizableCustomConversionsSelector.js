__d(
  "adsSignalsWebsiteOptimizableCustomConversionsSelector",
  [
    "AdsAccountStore",
    "AdsEventsManagerAppCustomConversionEligibilityDataProvider",
    "AdsEventsManagerAppCustomConversionEligibilityUtils",
    "LoadObject",
    "SignalsWebsiteOptimizedCustomConversionsDataProvider",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r(
        "SignalsWebsiteOptimizedCustomConversionsDataProvider",
      ).toFluxSelector(),
      s = r(
        "AdsEventsManagerAppCustomConversionEligibilityDataProvider",
      ).toFluxSelector(),
      u = r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccountID,
          r("AdsAccountStore").getSelectedBusinessID,
        ],
        function (t, n) {
          return { accountID: t, businessID: n };
        },
        { name: i.id + ".selectedScopeSelector" },
      ),
      c = r("adsCreateSelector")(
        [e, u, s],
        function (t, n, a) {
          var e = n.accountID,
            l = n.businessID;
          if (e == null)
            return r("LoadObject").withValue([], { creatorModuleID: i.id });
          var s = t.get(e),
            u = a.get({ adAccountID: e, businessID: l }),
            c = o(
              "AdsEventsManagerAppCustomConversionEligibilityUtils",
            ).resolveAppCustomConversionEligibility(u),
            d = c.eligibility;
          return d.can_create
            ? s
            : s.map(function (e) {
                return e.filter(function (e) {
                  return e.eventSourceType !== "application";
                });
              });
        },
        { name: i.id + ".selector" },
      ),
      d = c;
    l.default = d;
  },
  98,
);
