__d(
  "adsExperimentsGetDefaultDurationDays",
  ["AdsInsightsField", "AdsSplitTestSitevarConfig.experimental", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 14;
    function s(t, n) {
      return (t === "VALUE_OPTIMIZATION_GOAL" ||
        n === r("AdsInsightsField").RESULT_ROAS) &&
        r("justknobx")._("7141")
        ? e
        : r("AdsSplitTestSitevarConfig.experimental").DEFAULT_DURATION_DAYS;
    }
    l.default = s;
  },
  98,
);
