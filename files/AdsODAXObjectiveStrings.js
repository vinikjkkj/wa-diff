__d(
  "AdsODAXObjectiveStrings",
  ["fbt", "AdsAPIObjectives", "ads-objectives"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      switch (e) {
        case o("AdsAPIObjectives").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_AWARENESS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_SALES:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").APP_INSTALLS:
          return s._(/*BTDS*/ "");
        case o("ads-objectives").KPIObjectives.MIXED:
          return s._(/*BTDS*/ "");
        default:
          return "";
      }
    }
    function u(e, t, n) {
      switch ((t === void 0 && (t = !0), n === void 0 && (n = !1), e)) {
        case o("AdsAPIObjectives").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_AWARENESS:
          return n === !0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_SALES:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").APP_INSTALLS:
          return t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
        case o("ads-objectives").KPIObjectives.MIXED:
          return s._(/*BTDS*/ "");
        default:
          return "";
      }
    }
    function c(e) {
      switch (e) {
        case o("AdsAPIObjectives").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_AWARENESS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_SALES:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").APP_INSTALLS:
          return s._(/*BTDS*/ "");
        default:
          return "";
      }
    }
    function d(e) {
      switch (e) {
        case o("AdsAPIObjectives").LINK_CLICKS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_ENGAGEMENT:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_LEADS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_AWARENESS:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").OUTCOME_SALES:
          return s._(/*BTDS*/ "");
        case o("AdsAPIObjectives").APP_INSTALLS:
          return s._(/*BTDS*/ "");
        default:
          return u(e);
      }
    }
    ((l.getObjectiveNameLowerCase = e),
      (l.getObjectiveName = u),
      (l.getGuidedOnboardingObjectiveName = c),
      (l.getLWIGraduationObjectiveName = d));
  },
  226,
);
