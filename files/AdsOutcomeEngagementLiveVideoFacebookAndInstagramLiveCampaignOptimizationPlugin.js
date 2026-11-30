__d(
  "AdsOutcomeEngagementLiveVideoFacebookAndInstagramLiveCampaignOptimizationPlugin",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsConversionsCampaignOptimizationPlugin",
    "AdsLandingPageViewsUtils",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r("AdsConversionsCampaignOptimizationPlugin"),
        {
          type: "campaign/optimization",
          key: "outcome_engagement/live_video/facebook_and_instagram_live",
          pivots: {
            objective: r("AdsAPIObjectives").OUTCOME_ENGAGEMENT,
            promotedObjectType: r("AdsPromotedObjectTypes").LIVE_VIDEO,
            destinationType: r("AdCampaignDestination")
              .FACEBOOK_AND_INSTAGRAM_LIVE,
          },
          getSupportedOptimizationGoals: function () {
            return [
              r("AdsAPIOptimizationGoals").THRUPLAY,
              r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
            ].concat(
              o("AdsLandingPageViewsUtils").shouldUseLPVToVisitsRebranding()
                ? []
                : [r("AdsAPIOptimizationGoals").LINK_CLICKS],
              o(
                "AdsCampaignLiveVideoAdsUtils",
              ).getIsPostEngagementGoalIgLvaEnabled()
                ? [r("AdsAPIOptimizationGoals").POST_ENGAGEMENT]
                : [],
            );
          },
          getDefaultOptimizationGoal: function (t) {
            return r("AdsAPIOptimizationGoals").THRUPLAY;
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
