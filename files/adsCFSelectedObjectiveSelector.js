__d(
  "adsCFSelectedObjectiveSelector",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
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
            return t != null
              ? o("AdsAPICampaignGroupRecordUtils").getObjective(t)
              : r("AdsAPIObjectives").NONE;
          },
          i.id,
        ),
      ),
      s = e;
    l.default = s;
  },
  98,
);
