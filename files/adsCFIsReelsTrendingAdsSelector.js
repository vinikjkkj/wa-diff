__d(
  "adsCFIsReelsTrendingAdsSelector",
  [
    "AdsAPICampaignGroupRecordUtils",
    "adsCFMaybeCampaignGroupRecordSelector",
    "adsCreateSelector",
    "adsEnforcePureGetStores",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsEnforcePureGetStores")(
        r("adsCreateSelector")(
          [r("adsCFMaybeCampaignGroupRecordSelector")],
          function (t) {
            if (t != null) {
              var e;
              return (e = o(
                "AdsAPICampaignGroupRecordUtils",
              ).getIsReelsTrendingAdsEnabled(t)) != null
                ? e
                : !1;
            }
            return !1;
          },
          i.id,
        ),
      ),
      s = e;
    l.default = s;
  },
  98,
);
