__d(
  "adsCFActiveCampaignGroupProductCatalogSelector",
  [
    "AdsDynamicCampaignAdditionalCatalogOptions",
    "AdsLoadStateUtils_LEGACY",
    "LoadObject",
    "ProductCatalogExpensiveStore",
    "adsCFActiveCampaignGroupProductCatalogIDSelector",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
      [
        r("adsCFActiveCampaignGroupProductCatalogIDSelector"),
        r("ProductCatalogExpensiveStore").getSelector,
      ],
      function (t, n) {
        var e =
          t != null &&
          t !==
            o("AdsDynamicCampaignAdditionalCatalogOptions")
              .AdsDynamicCampaignAdditionalCatalogOptions.MANUAL_OPTION.id
            ? n(t)
            : null;
        return e
          ? o("AdsLoadStateUtils_LEGACY").toLoadObject(e)
          : r("LoadObject").empty({ creatorModuleID: i.id });
      },
      { name: i.id },
    );
    l.default = e;
  },
  98,
);
