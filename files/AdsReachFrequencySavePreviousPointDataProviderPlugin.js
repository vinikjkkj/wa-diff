__d(
  "AdsReachFrequencySavePreviousPointDataProviderPlugin",
  [
    "AdsAPIObjectives",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyVideoViewLengthConstraint",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: {
          isConversionGoal: !1,
          objective: r("AdsAPIObjectives").NONE,
          optimization: r("AdsReachFrequencyVideoViewLengthConstraint")
            .VIDEO_VIEW_10S,
          point: o("AdsReachFrequencyConstants").EMPTY_POINT,
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
