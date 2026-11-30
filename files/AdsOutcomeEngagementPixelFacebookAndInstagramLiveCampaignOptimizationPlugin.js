__d(
  "AdsOutcomeEngagementPixelFacebookAndInstagramLiveCampaignOptimizationPlugin",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsOutcomeEngagementLiveVideoFacebookAndInstagramLiveCampaignOptimizationPlugin",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r(
          "AdsOutcomeEngagementLiveVideoFacebookAndInstagramLiveCampaignOptimizationPlugin",
        ),
        {
          type: "campaign/optimization",
          key: "outcome_engagement/pixel/facebook_and_instagram_live",
          pivots: {
            objective: r("AdsAPIObjectives").OUTCOME_ENGAGEMENT,
            promotedObjectType: r("AdsPromotedObjectTypes").PIXEL,
            destinationType: r("AdCampaignDestination")
              .FACEBOOK_AND_INSTAGRAM_LIVE,
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
