__d(
  "AdsPersonaFidelityExperiment",
  [
    "AdsAPIOptimizationGoals",
    "AdsTargetingRelaxationDTEService",
    "adsRegulatedCategoriesContainHECRegulatedCategory",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        r("AdsTargetingRelaxationDTEService").isDefaultOptedOutOptimizationGoal(
          e,
        ) &&
        !r("adsRegulatedCategoriesContainHECRegulatedCategory")(
          t != null ? t : [],
        )
      );
    }
    function s(t, n, r) {
      return (r === void 0 && (r = !0), e(t, n) ? c(r) : !1);
    }
    function u(e, t) {
      return (e != null && e !== r("AdsAPIOptimizationGoals").NONE) ||
        r("adsRegulatedCategoriesContainHECRegulatedCategory")(
          t != null ? t : [],
        )
        ? !1
        : c(!1);
    }
    function c(e) {
      return e ? r("gkx")("29036") : r("gkx")("29037");
    }
    ((l.isEligibleForPersonaFidelity = e),
      (l.isPersonaFidelityTreatment = s),
      (l.shouldDeferPersonaFidelityAudienceDefault = u));
  },
  98,
);
