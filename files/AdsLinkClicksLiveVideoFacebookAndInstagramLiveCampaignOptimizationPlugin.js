__d(
  "AdsLinkClicksLiveVideoFacebookAndInstagramLiveCampaignOptimizationPlugin",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsLinkClicksCampaignOptimizationPlugin",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r("AdsLinkClicksCampaignOptimizationPlugin"),
        {
          type: "campaign/optimization",
          key: "link_clicks/live_video/facebook_and_instagram_live",
          pivots: {
            objective: r("AdsAPIObjectives").LINK_CLICKS,
            promotedObjectType: r("AdsPromotedObjectTypes").LIVE_VIDEO,
            destinationType: r("AdCampaignDestination")
              .FACEBOOK_AND_INSTAGRAM_LIVE,
          },
          getSupportedOptimizationGoals: function () {
            return [r("AdsAPIOptimizationGoals").LINK_CLICKS];
          },
          getDefaultOptimizationGoal: function (t) {
            return r("AdsAPIOptimizationGoals").LINK_CLICKS;
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
