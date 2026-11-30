__d(
  "adsReachFrequencyStateGetMrcVideoViewGrayOutReason",
  [
    "AdsAPIObjectives",
    "AdsPlacementAPISpecReaderUtils",
    "AdsReachFrequencyCreativeFormatPlugins",
    "AdsReachFrequencyOptimization",
    "adsReachFrequencyCreativeFormatIsSelectedFromFlags",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if (t.objective !== r("AdsAPIObjectives").VIDEO_VIEWS) return null;
      var n =
        e != null &&
        o(
          "AdsPlacementAPISpecReaderUtils",
        ).isOnlyActiveFacebookInstreamVideosPlacement(e);
      if (n)
        return o("AdsReachFrequencyOptimization")
          .OPTIMIZATION_GOAL_INCOMPATIBLE_WITH_FACEBOOK_INSTREAM_VIDEOS_TOOLTIP_MESSAGE;
      var a = t.adFormats,
        i = t.rfRestrictedFormatFlags;
      return (a &&
        a.some(function (e) {
          return e.formatType === "spherical_video";
        })) ||
        (i &&
          r("adsReachFrequencyCreativeFormatIsSelectedFromFlags")(
            r("AdsReachFrequencyCreativeFormatPlugins").get("VIDEO_360"),
            i,
          ))
        ? o("AdsReachFrequencyOptimization")
            .OPTIMIZATION_GOAL_INCOMPATIBLE_WITH_SPHERICAL_VIDEO_TOOLTIP_MESSAGE
        : null;
    }
    l.default = e;
  },
  98,
);
