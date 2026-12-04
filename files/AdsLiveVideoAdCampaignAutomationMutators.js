__d(
  "AdsLiveVideoAdCampaignAutomationMutators",
  [
    "AdsCampaignRecordAccessors",
    "AdsLiveVideoAdCampaignConfigMutators",
    "AdsLiveVideoAdUtils",
    "DateTime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 15;
    function s(t) {
      var n = t.account,
        a = t.campaign,
        i = t.declaredLiveHours,
        l = t.isIGLiveVideoAd,
        s = t.liveCadence,
        u = a;
      if (
        s != null &&
        (a.live_video_ad_campaign_config == null ||
          s !==
            o("AdsLiveVideoAdCampaignConfigMutators").getLiveVideoAdCadence(a))
      )
        if (
          ((u = o("AdsLiveVideoAdCampaignConfigMutators").setLiveVideoAdCadence(
            s,
            u,
          )),
          s === "SINGLE_LIVE")
        )
          ((u = r(
            "AdsCampaignRecordAccessors",
          ).live_video_ad_campaign_config.live_video_ad_type.set(
            l ? "IG_CURRENT_LIVE" : "CURRENT_LIVE",
            u,
          )),
            (u = o("AdsLiveVideoAdUtils").updateCurrentLiveVideoAdOptmisedTime(
              n,
              u,
              l,
            )));
        else {
          var c = r("DateTime").now(n.timezone_id),
            d =
              a.start_time != null && a.start_time !== ""
                ? r("DateTime").fromISOString(a.start_time, n.timezone_id)
                : null,
            m = d != null && !d.isBefore(c) ? d : c,
            p = m.addDays(e),
            _ =
              a.end_time == null ||
              a.end_time === "" ||
              r("DateTime")
                .fromISOString(a.end_time, n.timezone_id)
                .isBefore(p);
          ((d == null || (_ && d.isBefore(c))) &&
            (u = r("AdsCampaignRecordAccessors").start_time.set(
              m.toISOString(),
              u,
            )),
            _ &&
              (u = r("AdsCampaignRecordAccessors").end_time.set(
                p.toISOString(),
                u,
              )));
        }
      if (
        i !== void 0 &&
        o("AdsLiveVideoAdCampaignConfigMutators").getLiveVideoAdCadence(u) ===
          "MULTIPLE_LIVES"
      ) {
        var f,
          g = o(
            "AdsLiveVideoAdCampaignConfigMutators",
          ).getDeclaredLiveSecondsFromHours(
            i,
            (f = u.live_video_ad_campaign_config) == null
              ? void 0
              : f.declared_live_seconds,
          );
        u = r(
          "AdsCampaignRecordAccessors",
        ).live_video_ad_campaign_config.declared_live_seconds.set(g, u);
      }
      return u;
    }
    l.updateLiveVideoCampaignAutomationConfig = s;
  },
  98,
);
