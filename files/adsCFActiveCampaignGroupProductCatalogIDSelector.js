__d(
  "adsCFActiveCampaignGroupProductCatalogIDSelector",
  [
    "AdsAPICampaignGroupRecordUtils",
    "adsCFCampaignGroupRecordSelector",
    "adsCreateSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsCFCampaignGroupRecordSelector")],
        function (t) {
          return o(
            "AdsAPICampaignGroupRecordUtils",
          ).getPromotedObjectProductCatalogID(t);
        },
        { name: i.id },
      ),
      s = e;
    l.default = s;
  },
  98,
);
