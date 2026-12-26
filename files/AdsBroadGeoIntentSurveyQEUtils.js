__d(
  "AdsBroadGeoIntentSurveyQEUtils",
  ["justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e === "OPT_IN" ? r("qex")._("6086") : r("qex")._("6087");
    }
    function s(e) {
      e === "OPT_IN" ? r("qex")._("5134") : r("qex")._("6088");
    }
    function u(t) {
      return e(t) != null;
    }
    function c(t) {
      return e(t) === !0;
    }
    function d() {
      return (u("OPT_IN") || u("OPT_OUT")) && r("justknobx")._("7729");
    }
    ((l.logBroadGeoIntentSurveyExposure = s),
      (l.isInBroadGeoIntentSurveyExperiment = u),
      (l.isInBroadGeoIntentSurveyTreatment = c),
      (l.isInAnyBroadGeoIntentSurveyExperiment = d));
  },
  98,
);
