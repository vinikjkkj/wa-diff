__d(
  "adsReachFrequencyAdFormatsGetDefaultAdFormats",
  [
    "AdsAPIObjectives",
    "AdsReachFrequencyAdFormatsConstants",
    "AdsThruPlayDurationUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      if (t)
        return [
          o("AdsReachFrequencyAdFormatsConstants").DEFAULT_VIDEO_AD_FORMAT,
        ];
      var a =
        e === r("AdsAPIObjectives").VIDEO_VIEWS ||
        e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
        o("AdsThruPlayDurationUtils").isThruPlayFamilyGoal(n);
      return a
        ? [o("AdsReachFrequencyAdFormatsConstants").DEFAULT_VIDEO_AD_FORMAT]
        : [o("AdsReachFrequencyAdFormatsConstants").DEFAULT_IMAGE_AD_FORMAT];
    }
    l.default = e;
  },
  98,
);
