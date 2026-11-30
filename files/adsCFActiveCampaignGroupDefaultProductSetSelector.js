__d(
  "adsCFActiveCampaignGroupDefaultProductSetSelector",
  [
    "LoadObject",
    "ProductCatalogOldestProductSetDataProvider",
    "adsCFActiveCampaignGroupIsBwPSelector",
    "adsCFActiveCampaignGroupProductCatalogIDSelector",
    "adsCreateSelector",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("ProductCatalogOldestProductSetDataProvider").toFluxSelector(),
      s = r("adsCreateSelector")(
        [
          r("adsCFActiveCampaignGroupProductCatalogIDSelector"),
          r("adsCFActiveCampaignGroupIsBwPSelector"),
          e,
        ],
        function (t, n, o) {
          return r("isFalsey")(t)
            ? r("LoadObject").empty({ creatorModuleID: i.id })
            : o.get({
                catalogID: t,
                getNonEmptyIfExists: !0,
                filterBwPSets: n,
              });
        },
        { name: i.id },
      ),
      u = s;
    l.default = u;
  },
  98,
);
