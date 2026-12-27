__d(
  "ConversionsAPICostPerResultFbts",
  [
    "fbt",
    "CAPICPAUpsellStatsConstants",
    "CAPIStudyDetailsFbt",
    "GeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = 100,
      d = 0.05,
      m = 0,
      p = 0.05;
    function _() {
      return (
        Number(o("CAPICPAUpsellStatsConstants").getCAPICPAReductionPercent()) /
        c
      );
    }
    function f() {
      return s._(/*BTDS*/ "");
    }
    var g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ "");
    function v() {
      var e = u.jsx(r("GeoLink.react"), {
        href: "https://www.facebook.com/business/help/181058782494426?ref=search_new_1/",
        target: "_blank",
        children: s._(/*BTDS*/ ""),
      });
      return s._(/*BTDS*/ "", [
        s._param("link to about estimated article'", e),
      ]);
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S() {
      var e = u.jsx(r("GeoLink.react"), {
        href: "https://www.facebook.com/business/help/181058782494426?ref=search_new_1/",
        target: "_blank",
        children: s._(/*BTDS*/ ""),
      });
      return s._(/*BTDS*/ "", [
        s._param("link to about estimated article'", e),
      ]);
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R() {
      return s._(/*BTDS*/ "");
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L() {
      return o("CAPIStudyDetailsFbt").getCAPIUpdatedStudyDetailsFbt();
    }
    function E(e) {
      return e === m ? L() : e >= d ? S() : R();
    }
    ((l.ONE_HUNDRED = c),
      (l.CPR_THRESHOLD_ML_CPA = d),
      (l.CPR_NO_VALUE = m),
      (l.CPA_LOW_PERCENTAGE_THRESHOLD = p),
      (l.getCprGlobalMlCpa = _),
      (l.getMedianLowerCostPerResultHeading = f),
      (l.MEDIAN_LOWER_COST_PER_RESULT_TOOLTIP_DESCRIPTION = g),
      (l.HOW_ITS_USED_HEADER = h),
      (l.HOW_ITS_USED_DESCRIPTION = y),
      (l.HOW_ITS_CALCULATED_DESCRIPTION = C),
      (l.HOW_ITS_CALCULATED_HEADER = b),
      (l.getAlyCprPotentialOutcomeTooltipDescription = v),
      (l.getAlyMLCprPotentialOutcomeTooltipDescription = S),
      (l.getAlyMLCprACRTooltipDescription = R),
      (l.getAlyMLGlobalCprTooltipDescription = L),
      (l.getCpaReductionTooltipContent = E));
  },
  226,
);
