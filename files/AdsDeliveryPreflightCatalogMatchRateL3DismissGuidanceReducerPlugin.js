__d(
  "AdsDeliveryPreflightCatalogMatchRateL3DismissGuidanceReducerPlugin",
  ["immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = r("immutable")
              .Set(t.dismissedRecommendationsMap.get("catalog_match_rate_l3"))
              .union(n.campaignGroupIDs),
            o = t.dismissedRecommendationsMap.set("catalog_match_rate_l3", e);
          return babelHelpers.extends({}, t, {
            dismissedRecommendationsMap: o,
          });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
