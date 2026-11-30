__d(
  "adsLiveVideoAdCampaignConfigAccessorsFactory",
  ["AdsAdObjectsAccessorUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return babelHelpers.extends(
        {},
        (n = o("AdsAdObjectsAccessorUtils")).baseFieldAccessorFactory(e, t),
        {
          declared_live_seconds: n.basicFieldAccessorFactory(
            e,
            t,
            "declared_live_seconds",
          ),
          live_cadence: n.basicFieldAccessorFactory(e, t, "live_cadence"),
          live_video_ad_type: n.basicFieldAccessorFactory(
            e,
            t,
            "live_video_ad_type",
          ),
        },
      );
    }
    l.default = e;
  },
  98,
);
