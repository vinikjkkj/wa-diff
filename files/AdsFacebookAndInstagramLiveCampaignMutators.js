__d(
  "AdsFacebookAndInstagramLiveCampaignMutators",
  [
    "AdCampaignDestination",
    "AdsCampaignOptimizationPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsLiveVideoAdCampaignConfigMutators",
    "AdsMutators",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("AdsCampaignOptimizationPluginResolver").resolve({
        objective: e,
        promotedObjectType: r("AdsPromotedObjectTypes").LIVE_VIDEO,
        destinationType: r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE,
      });
      return t.getDefaultOptimizationGoal({ hasBackingApplication: !1 });
    }
    function s(e) {
      return e === "SCHEDULED_LIVE" || e === "IG_SCHEDULED_LIVE"
        ? "SCHEDULED_LIVE"
        : "CURRENT_LIVE";
    }
    function u(t, n) {
      var a,
        i = e(t.objective),
        l = o("AdsMutators").chain(
          r("AdsCampaignRecordAccessors").conversion_locations.set(
            r("AdsPromotedObjectTypes").LIVE_VIDEO,
          ),
          r("AdsCampaignRecordAccessors").optimization_goal.set(i),
          r("AdsCampaignRecordAccessors").destination_type.set(
            r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE,
          ),
        )(n);
      return o("AdsLiveVideoAdCampaignConfigMutators").getLiveVideoAdCadence(
        n,
      ) === "MULTIPLE_LIVES"
        ? l
        : r(
            "AdsCampaignRecordAccessors",
          ).live_video_ad_campaign_config.live_video_ad_type.set(
            s(
              (a = n.live_video_ad_campaign_config) == null
                ? void 0
                : a.live_video_ad_type,
            ),
            l,
          );
    }
    ((l.getFacebookAndInstagramLiveVideoAdType = s),
      (l.updateCampaignCoreFieldsForFacebookAndInstagramLiveDestination = u));
  },
  98,
);
