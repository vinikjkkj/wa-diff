__d(
  "adsReachFrequencyCreativeFormatGetNewCampaignState",
  [
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsPlacementAPISpecDefaultsUtils",
    "AdsPlacementAPISpecWriterUtils",
    "AdsReachFrequencyCreativeFormatPlugins",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l) {
      var s = r("AdsReachFrequencyCreativeFormatPlugins").get(t);
      if (s) {
        var u = s.getNewCampaignState(e, n, a, i, l);
        return o("AdsMutators").mutateEach(u, e, function (e) {
          var t,
            n,
            i = (t = e.targeting) == null ? void 0 : t.publisher_platforms,
            l =
              (n =
                i == null
                  ? void 0
                  : i.reduce(function (e, t) {
                      return o(
                        "AdsPlacementAPISpecWriterUtils",
                      ).recomputePublisherPlatform(e, t, a);
                    }, e)) != null
                ? n
                : e;
          return r("AdsCampaignRecordAccessors").targeting.device_platforms.set(
            o("AdsPlacementAPISpecDefaultsUtils").getDevicePlatforms(a),
            l,
          );
        });
      }
      return n;
    }
    l.default = e;
  },
  98,
);
