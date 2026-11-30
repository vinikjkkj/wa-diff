__d(
  "isOnlyWAMMSelector",
  [
    "AdsCampaignRecordAccessors",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorSelectors",
    "WAMOStatusAdsManagerUtils",
    "adsChooseSelector",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("AdsUEditorCampaignSelectors").eligibilityInformationArray,
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").campaign.bulkByAccessor(
              r("AdsCampaignRecordAccessors").optimization_goal.get,
            ),
            null,
          ),
        ],
        function (t, n) {
          return (
            o(
              "WAMOStatusAdsManagerUtils",
            ).isWAMMUnknownAgeEligibleOptimizationGoal(n) &&
            t.some(function (e) {
              return o(
                "WAMOStatusAdsManagerUtils",
              ).isWAMMUnknownAgeEligiblePlacement(e);
            })
          );
        },
        { name: i.id + ".isOnlyWAMMSelector" },
      ),
      s = r("adsChooseSelector")(
        function () {
          return o(
            "WAMOStatusAdsManagerUtils",
          ).isAdAccountEligibleForWAMMUnknownAge();
        },
        e,
        r("adsCreateSelector")(
          [],
          function () {
            return !1;
          },
          { name: i.id },
        ),
        !0,
        i.id + ".isOnlyWAMMSelectorGated",
      ),
      u = s;
    l.default = u;
  },
  98,
);
