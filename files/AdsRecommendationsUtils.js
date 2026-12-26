__d(
  "AdsRecommendationsUtils",
  ["gkx", "justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return !0;
    }
    function s() {
      return !0;
    }
    function u() {
      return !0;
    }
    function c() {
      return !0;
    }
    function d() {
      return (
        r("justknobx")._("5602") &&
        r("justknobx")._("3161") &&
        r("qex")._("2072") === !0
      );
    }
    function m(e) {
      return e ? (d() ? "guidance" : "toggle") : "hidden";
    }
    function p(e) {
      return m(e) === "toggle";
    }
    function _() {
      return r("gkx")("10788");
    }
    function f(e) {
      return e || (r("justknobx")._("3161") && r("justknobx")._("5951"));
    }
    function g() {
      return !0;
    }
    function h() {
      return r("gkx")("11309");
    }
    function y() {
      return !0;
    }
    function C() {
      return r("gkx")("11102") === !0;
    }
    function b() {
      return r("gkx")("21402") === !0 || C();
    }
    function v() {
      return !C() && r("gkx")("29383") === !0;
    }
    function S() {
      return b() || v();
    }
    function R() {
      return r("gkx")("8798");
    }
    function L() {
      return (r("gkx")("12948"), !0);
    }
    ((l.getIsASLPostPublishModalEnabled = e),
      (l.getIsHVSPostPublishRecommendationEnabled = s),
      (l.getIsZeroOutcomeBudgetPostPublishModalEnabled = u),
      (l.getIsCTXZeroOutcomeBudgetPostPublishModalEnabled = c),
      (l.getSAMDestinationSectionVariant = m),
      (l.getShouldShowSAMPerAdToggle = p),
      (l.getIsShopsMessagingOptOutModalEnabled = _),
      (l.getShouldShowShopsMessagingOptOutModalForSettings = f),
      (l.getIsOutcomeForecasterBudgetPostPublishModalEnabled = g),
      (l.getIsBudgetSeasonalRecommendationPostPublishModalEnabled = h),
      (l.getIsNarrowWebsiteCustomAudiencePostPublishModalEnabled = y),
      (l.getIsIGConnectUpsellPostPublishInHBTSpace = C),
      (l.getIsIGConnectUpsellCreateFlowEnabled = b),
      (l.getIsIGConnectUpsellDuplicationEnabled = v),
      (l.getIsIGConnectUpsellPostPublishEnabled = S),
      (l.getIsAdsPreflightMockData = R),
      (l.getIsUnderpoweredExperimentPostPublishModalEnabled = L));
  },
  98,
);
