__d(
  "logReachFrequencyData",
  [
    "AdsInterfacesLogger",
    "AdsReachFrequencySession",
    "AdsReelsTrendingAdsUtils",
    "getByPath",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a = t && t.campaign_id,
        i = r("getByPath")(n, ["previous_prediction", "id"], null),
        l = o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromFlowState(n),
        s = JSON.stringify({ is_reels_trending_ads: l });
      r("AdsInterfacesLogger").log(
        {
          eventCategory: "reach_frequency_sheet",
          eventName: e,
          data: babelHelpers.extends({}, t, {
            rf_session_id: r("AdsReachFrequencySession").get(),
            action_session_id: a,
            rf_prediction_id: t && t.rf_prediction_id === 0 ? null : i,
            sub_session_id: a,
            metadata: s,
          }),
        },
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
      );
    }
    l.default = e;
  },
  98,
);
