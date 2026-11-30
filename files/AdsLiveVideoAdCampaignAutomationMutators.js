__d(
  "AdsLiveVideoAdCampaignAutomationMutators",
  [
    "AdsCampaignRecordAccessors",
    "AdsLiveVideoAdCampaignConfigMutators",
    "AdsLiveVideoAdUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.account,
        n = e.campaign,
        a = e.declaredLiveHours,
        i = e.isIGLiveVideoAd,
        l = e.liveCadence,
        s = n;
      if (
        (l != null &&
          (n.live_video_ad_campaign_config == null ||
            l !==
              o("AdsLiveVideoAdCampaignConfigMutators").getLiveVideoAdCadence(
                n,
              )) &&
          ((s = o("AdsLiveVideoAdCampaignConfigMutators").setLiveVideoAdCadence(
            l,
            s,
          )),
          l === "SINGLE_LIVE" &&
            ((s = r(
              "AdsCampaignRecordAccessors",
            ).live_video_ad_campaign_config.live_video_ad_type.set(
              i ? "IG_CURRENT_LIVE" : "CURRENT_LIVE",
              s,
            )),
            (s = o("AdsLiveVideoAdUtils").updateCurrentLiveVideoAdOptmisedTime(
              t,
              s,
              i,
            )))),
        a !== void 0 &&
          o("AdsLiveVideoAdCampaignConfigMutators").getLiveVideoAdCadence(s) ===
            "MULTIPLE_LIVES")
      ) {
        var u,
          c = o(
            "AdsLiveVideoAdCampaignConfigMutators",
          ).getDeclaredLiveSecondsFromHours(
            a,
            (u = s.live_video_ad_campaign_config) == null
              ? void 0
              : u.declared_live_seconds,
          );
        s = r(
          "AdsCampaignRecordAccessors",
        ).live_video_ad_campaign_config.declared_live_seconds.set(c, s);
      }
      return s;
    }
    l.updateLiveVideoCampaignAutomationConfig = e;
  },
  98,
);
