__d(
  "adsCFActiveCampaignGroupIsPcaUnifiedCollaborativeAdSelector",
  [
    "AdsPCAUnificationUtils",
    "AdsUEditorCampaignGroupSelectors",
    "adsUEditorInjectCFCampaignGroupContext",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsUEditorInjectCFCampaignGroupContext")(
        o("AdsUEditorCampaignGroupSelectors").campaignGroups.somePlainObject(
          function (e) {
            return o("AdsPCAUnificationUtils").isPcaUnifiedCollaborativeAd(e);
          },
        ),
      ),
      s = e;
    l.default = s;
  },
  98,
);
