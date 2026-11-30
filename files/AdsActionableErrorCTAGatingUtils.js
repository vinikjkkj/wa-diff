__d(
  "AdsActionableErrorCTAGatingUtils",
  ["gkx", "isAdsSimpleCreateSurface"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return !r("isAdsSimpleCreateSurface")() && r("gkx")("26676");
    }
    function s() {
      return !r("isAdsSimpleCreateSurface")() && r("gkx")("29752");
    }
    ((l.isActionableErrorCTAEnabled = e),
      (l.isOtherActionableErrorCTAEnabled = s));
  },
  98,
);
