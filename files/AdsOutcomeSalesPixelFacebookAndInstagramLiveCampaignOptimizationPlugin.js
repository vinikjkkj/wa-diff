__d(
  "AdsOutcomeSalesPixelFacebookAndInstagramLiveCampaignOptimizationPlugin",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsOutcomeSalesLiveVideoFacebookAndInstagramLiveCampaignOptimizationPlugin",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r(
          "AdsOutcomeSalesLiveVideoFacebookAndInstagramLiveCampaignOptimizationPlugin",
        ),
        {
          type: "campaign/optimization",
          key: "outcome_sales/pixel/facebook_and_instagram_live",
          pivots: {
            objective: r("AdsAPIObjectives").OUTCOME_SALES,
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
