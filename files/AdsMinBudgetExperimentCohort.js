__d(
  "AdsMinBudgetExperimentCohort",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("gkx")("26724")
        ? e
          ? r("qex")._("5874")
          : r("qex")._("5875")
        : null;
    }
    function s() {
      var t = e(!1);
      return (
        t != null && ["aggressive", "conservative", "recommended"].includes(t)
      );
    }
    ((l.getMinBudgetExperimentCohort = e),
      (l.isMinBudgetExperimentTreatmentWithoutExposureLogging = s));
  },
  98,
);
