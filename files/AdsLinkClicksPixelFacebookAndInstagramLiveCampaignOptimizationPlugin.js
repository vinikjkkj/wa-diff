__d(
  "AdsLinkClicksPixelFacebookAndInstagramLiveCampaignOptimizationPlugin",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsLinkClicksLiveVideoFacebookAndInstagramLiveCampaignOptimizationPlugin",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r(
          "AdsLinkClicksLiveVideoFacebookAndInstagramLiveCampaignOptimizationPlugin",
        ),
        {
          type: "campaign/optimization",
          key: "link_clicks/pixel/facebook_and_instagram_live",
          pivots: {
            objective: r("AdsAPIObjectives").LINK_CLICKS,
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
