__d(
  "adsUEditorActiveCampaignGroupCollaborativeAdsProductSetSelector",
  [
    "AdsBulkValueUtils",
    "LoadObject",
    "ProductCatalogAllProductsProductSetDataProvider",
    "adsCFActiveCampaignGroupIsPcaUnifiedCollaborativeAdSelector",
    "adsCreateSelector",
    "adsUEditorCampaignGroupProductCatalogIDSelector",
    "adsUEditorInjectCFCampaignGroupContext",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r(
        "ProductCatalogAllProductsProductSetDataProvider",
      ).toFluxSelector(),
      s = r("adsUEditorInjectCFCampaignGroupContext")(
        r("adsUEditorCampaignGroupProductCatalogIDSelector"),
      ),
      u = r("adsCreateSelector")(
        [
          r("adsCFActiveCampaignGroupIsPcaUnifiedCollaborativeAdSelector"),
          s,
          e,
        ],
        function (t, n, a) {
          var e = o("AdsBulkValueUtils").getUniformValueOrDefault(n, null);
          return !t || e == null
            ? r("LoadObject").empty({ creatorModuleID: i.id })
            : a.get(e);
        },
        { name: i.id },
      ),
      c = u;
    l.default = c;
  },
  98,
);
