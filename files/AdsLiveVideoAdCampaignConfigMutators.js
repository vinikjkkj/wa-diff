__d(
  "AdsLiveVideoAdCampaignConfigMutators",
  [
    "invariant",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorLiveVideoAdsConstants",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t, n;
      return (t =
        (n = e.live_video_ad_campaign_config) == null
          ? void 0
          : n.live_cadence) != null
        ? t
        : "SINGLE_LIVE";
    }
    function u(e, t) {
      var n,
        a,
        i = r(
          "AdsCampaignRecordAccessors",
        ).live_video_ad_campaign_config.live_cadence.set(e, t);
      return e === "MULTIPLE_LIVES"
        ? r(
            "AdsCampaignRecordAccessors",
          ).live_video_ad_campaign_config.live_video_ad_type.set(null, i)
        : o("AdsMutators").chain(
            r(
              "AdsCampaignRecordAccessors",
            ).live_video_ad_campaign_config.declared_live_seconds.set(null),
            r(
              "AdsCampaignRecordAccessors",
            ).live_video_ad_campaign_config.live_video_ad_type.set(
              (n =
                (a = t.live_video_ad_campaign_config) == null
                  ? void 0
                  : a.live_video_ad_type) != null
                ? n
                : "NONE",
            ),
          )(i);
    }
    function c(e, t) {
      if ((t === void 0 && (t = null), e == null)) return null;
      if (
        t != null &&
        Number.isSafeInteger(t) &&
        t > 0 &&
        e === t / o("AdsUEditorLiveVideoAdsConstants").SECONDS_PER_HOUR
      )
        return t;
      var n = e * o("AdsUEditorLiveVideoAdsConstants").SECONDS_PER_HOUR;
      if (Number.isSafeInteger(n) && n > 0) return n;
      var r = Math.round(n);
      return Number.isSafeInteger(r) &&
        r > 0 &&
        e === r / o("AdsUEditorLiveVideoAdsConstants").SECONDS_PER_HOUR
        ? r
        : null;
    }
    function d(t, n) {
      var o;
      e(n) === "MULTIPLE_LIVES" || s(0, 193701);
      var a = c(
        t,
        (o = n.live_video_ad_campaign_config) == null
          ? void 0
          : o.declared_live_seconds,
      );
      return (
        a != null || s(0, 193700),
        r(
          "AdsCampaignRecordAccessors",
        ).live_video_ad_campaign_config.declared_live_seconds.set(a, n)
      );
    }
    function m(t) {
      var n,
        r =
          (n = t.live_video_ad_campaign_config) == null
            ? void 0
            : n.declared_live_seconds;
      return e(t) === "MULTIPLE_LIVES" && r != null
        ? r / o("AdsUEditorLiveVideoAdsConstants").SECONDS_PER_HOUR
        : null;
    }
    function p(t, n) {
      var r,
        o,
        a = ((r = n.daily_budget) != null ? r : 0) > 0;
      return (
        e(n) === "MULTIPLE_LIVES" &&
        ((o = n.live_video_ad_campaign_config) == null
          ? void 0
          : o.declared_live_seconds) != null &&
        a !== (t === "daily")
      );
    }
    function _(t) {
      return (
        e(t) === "MULTIPLE_LIVES" || s(0, 193701),
        r(
          "AdsCampaignRecordAccessors",
        ).live_video_ad_campaign_config.declared_live_seconds.set(null, t)
      );
    }
    ((l.getLiveVideoAdCadence = e),
      (l.setLiveVideoAdCadence = u),
      (l.getDeclaredLiveSecondsFromHours = c),
      (l.setDeclaredLiveHours = d),
      (l.getDeclaredLiveHours = m),
      (l.isDeclaredLiveHoursBudgetModeChange = p),
      (l.clearDeclaredLiveHours = _));
  },
  98,
);
