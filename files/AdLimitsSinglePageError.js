__d(
  "AdLimitsSinglePageError",
  ["fbt", "AdLimitsStatusUtils"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("pageLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
      ]);
    }
    function u(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("scopeLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
      ]);
    }
    function c(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("pageLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
      ]);
    }
    function d(e, t) {
      var n = o("AdLimitsStatusUtils").adLimitLearnMoreLink();
      return s._(/*BTDS*/ "", [
        s._param("scopeLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
        s._param("Learn More link", n),
      ]);
    }
    function m(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("pageLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
      ]);
    }
    function p(e, t) {
      var n = o("AdLimitsStatusUtils").adLimitLearnMoreLink();
      return s._(/*BTDS*/ "", [
        s._param("scopeLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
        s._param("Learn More link", n),
      ]);
    }
    function _(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("pageLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
      ]);
    }
    function f(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("scopeLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
      ]);
    }
    function g(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("pageLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
      ]);
    }
    function h(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("scopeLimit", o("AdLimitsStatusUtils").formatLimit(t)),
        s._param("pageName", e),
      ]);
    }
    ((l.singleStatusRunningAdExceedPageLimitError = e),
      (l.singleStatusRunningAdExceedScopeLimitError = u),
      (l.singleStatusNonRunningAdReachPageLimitError = c),
      (l.singleStatusNonRunningAdReachScopeLimitError = d),
      (l.singleStatusNonRunningAdExceedPageLimitError = m),
      (l.singleStatusNonRunningAdExceedScopeLimitError = p),
      (l.mixedRunningStatusAdReachPageLimitError = _),
      (l.mixedRunningStatusAdReachScopeLimitError = f),
      (l.mixedRunningStatusAdExceedPageLimitError = g),
      (l.mixedRunningStatusAdExceedScopeLimitError = h));
  },
  226,
);
