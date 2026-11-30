__d(
  "adsReachFrequencyStateIsBudgetReachInvalid",
  ["AdsReachFrequencyConstants", "adsReachFrequencyStateIsErrorPresent"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return [
        (t = o("AdsReachFrequencyConstants")).ReachFrequencyErrorCodes
          .BUDGET_TOO_SMALL,
        t.ReachFrequencyErrorCodes.BUDGET_TOO_LARGE,
        t.ReachFrequencyErrorCodes.BUDGET_2S_VV_TOO_SMALL,
        t.ReachFrequencyErrorCodes.BUDGET_2S_VV_TOO_LARGE,
        t.ReachFrequencyErrorCodes.BUDGET_15S_VV_TOO_SMALL,
        t.ReachFrequencyErrorCodes.BUDGET_15S_VV_TOO_LARGE,
      ].some(function (t) {
        return r("adsReachFrequencyStateIsErrorPresent")(e, t);
      });
    }
    l.default = e;
  },
  98,
);
