__d(
  "AdLimitsMultiplePageError",
  ["fbt", "AdLimitsStatusUtils", "intlList"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = e.pageName,
        n = o("AdLimitsStatusUtils").getProblematicLimit(e);
      return s._(/*BTDS*/ "", [
        s._param("pageName", t),
        s._param("pageLimit", o("AdLimitsStatusUtils").formatLimit(n)),
      ]);
    }
    function u(t) {
      var n = t.map(e);
      return s._(/*BTDS*/ "", [s._param("pageNames", r("intlList")(n))]);
    }
    function c(t) {
      var n = t.map(e);
      return s._(/*BTDS*/ "", [s._param("pageNames", r("intlList")(n))]);
    }
    function d(t) {
      var n = t.map(e);
      return s._(/*BTDS*/ "", [s._param("pageNames", r("intlList")(n))]);
    }
    ((l.nonRunningAdsReachLimitError = u),
      (l.runningAdsExceedLimitError = c),
      (l.mixedRunningAdsMixedLimitError = d));
  },
  226,
);
