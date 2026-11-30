__d(
  "AdsAutoApplyConfig",
  [
    "AdsEventsManagerTypeCastUtils",
    "AutoApplyActionEvaluationMap",
    "AutoApplyActionMap",
    "AutoApplyActionType",
    "AutoApplyEvaluationActionMap",
    "AutoApplyEvaluationGuidanceMap",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o(
        "AutoApplyEvaluationActionMap",
      ).AutoApplyEvaluationActionMap.get(e);
      return t != null ? t : null;
    }
    function s(e) {
      var t = c(e);
      return t != null ? r("AutoApplyActionEvaluationMap")[t] : null;
    }
    function u(e) {
      var t = c(e);
      return t != null ? r("AutoApplyActionMap")[t] : null;
    }
    function c(e) {
      var t = o("AdsEventsManagerTypeCastUtils").tryCastToEnum(
        e,
        r("AutoApplyActionType"),
      );
      return t;
    }
    function d(e) {
      return r("AutoApplyEvaluationGuidanceMap")[e];
    }
    ((l.getAutoApplyEvaluationActionMap = e),
      (l.getAutoApplyActionEvaluationMap = s),
      (l.getAutoApplyActionMap = u),
      (l.getAutoApplyActionType = c),
      (l.getAutoApplyGuidanceIDByEvaluationType = d));
  },
  98,
);
