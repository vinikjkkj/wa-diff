__d(
  "AdsDeliveryPreflightCatalogMatchRateDismissGuidanceReducerPlugin",
  ["immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = r("immutable")
              .Set(t.dismissedRecommendationsMap.get("catalog_match_rate"))
              .union(n.adgroupIDs),
            o = t.dismissedRecommendationsMap.set("catalog_match_rate", e);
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
