__d(
  "WAMOStatusExpansionGatingUtils",
  ["AdsAPIOptimizationGoals", "WAMOStatusAdsManagerUtils", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("7161");
    }
    function s() {
      return r("gkx")("21300");
    }
    function u() {
      return r("gkx")("24679");
    }
    function c() {
      return r("gkx")("8203");
    }
    function d(e) {
      return e === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS && c();
    }
    function m() {
      return (
        o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForWAMOStatus() &&
        r("gkx")("22304")
      );
    }
    function p() {
      return (
        o("WAMOStatusAdsManagerUtils").isAdAccountEligibleForWAMOStatus() &&
        r("gkx")("7525")
      );
    }
    ((l.isAdAccountEligibleForEUExpansion = e),
      (l.isAdAccountEligibleForCarouselExpansion = s),
      (l.isAdAccountEligibleForOCExpansion = u),
      (l.isAdAccountOnOCHoldoutBiglist = c),
      (l.isAPlusPBlockedForOCHoldout = d),
      (l.isAdAccountEligibleForLPVExpansion = m),
      (l.isAdAccountEligibleForWAFlowExpansion = p));
  },
  98,
);
