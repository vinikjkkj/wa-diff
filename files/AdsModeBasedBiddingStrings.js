__d(
  "AdsModeBasedBiddingStrings",
  [
    "fbt",
    "AdsAPIBidStrategies",
    "AdsBiddingGuidanceUtils",
    "AdsBulkValueUtils",
    "AdsLearnMore.react",
    "AdsModeBasedBiddingUtils",
    "AdsUnificationConversionContent",
    "AdsVolumeROASUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c() {
      return s._(/*BTDS*/ "");
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d() {
      return s._(/*BTDS*/ "");
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
      return p(e) ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function p(e) {
      return (
        e === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS &&
        o("AdsModeBasedBiddingUtils").isBidStrategyEligibleForModeBasedBidding(
          e,
        )
      );
    }
    function _(e) {
      return p(e) ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function f(e) {
      return p(e) ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function g(e) {
      return p(e) ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      return p(e) ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function C() {
      return u.jsx(r("AdsLearnMore.react"), {
        cmsID: o("AdsUnificationConversionContent").COST_PER_RESULT_GOAL_CMS_ID,
        label: s._(/*BTDS*/ ""),
      });
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b() {
      var e = C();
      return s._(/*BTDS*/ "", [s._param("cost per result goal link", e)]);
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v() {
      if (o("AdsBiddingGuidanceUtils").isBiddingGuidanceEnabled()) return b();
      var e = C();
      return s._(/*BTDS*/ "", [s._param("cost per result goal link", e)]);
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S(e) {
      return s._(/*BTDS*/ "", [s._param("formatted ROAS value", e)]);
    }
    S.displayName = S.name + " [from " + i.id + "]";
    function R() {
      return s._(/*BTDS*/ "");
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e) {
      return e === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function E(e, t, n) {
      return n ? R() : t ? L(e) : void 0;
    }
    function k(e) {
      return e == null || e === "NONE"
        ? null
        : e === "VOLUME_FOCUSED"
          ? s._(/*BTDS*/ "")
          : e === "BALANCED"
            ? s._(/*BTDS*/ "")
            : e === "COST_FOCUSED"
              ? s._(/*BTDS*/ "")
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function I(e) {
      return o("AdsBulkValueUtils").isMixedValue(e)
        ? P()
        : k(o("AdsBulkValueUtils").getUniformValue(e));
    }
    function T(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [
            s._param("value", e),
            s._param("bidding mode label", t),
          ]);
    }
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [s._param("bid strategy", t), s._param("value", e)]);
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x() {
      var e = u.jsx("strong", { children: s._(/*BTDS*/ "") }),
        t = u.jsx("strong", { children: s._(/*BTDS*/ "") });
      if (o("AdsVolumeROASUtils").isVolumeROASEnabled()) {
        var n = u.jsx("strong", { children: s._(/*BTDS*/ "") });
        return s._(/*BTDS*/ "", [
          s._param("highest volume", n),
          s._param("cost per result goal", e),
          s._param("roas goal", t),
        ]);
      }
      return s._(/*BTDS*/ "", [
        s._param("cost per result goal", e),
        s._param("roas goal", t),
      ]);
    }
    x.displayName = x.name + " [from " + i.id + "]";
    function $() {
      return s._(/*BTDS*/ "");
    }
    $.displayName = $.name + " [from " + i.id + "]";
    function P() {
      return s._(/*BTDS*/ "");
    }
    ((P.displayName = P.name + " [from " + i.id + "]"),
      (l.getGoalFlexibilityTitle = c),
      (l.getGoalFlexibilityCheckboxLabel = d),
      (l.getGoalFlexibilityCheckboxDescription = m),
      (l.getGoalFlexibilityTooltipText = _),
      (l.getGoalFlexibilityResultsHeading = f),
      (l.getGoalFlexibilityResultsBody = g),
      (l.getGoalFlexibilityEducationHeading = h),
      (l.getGoalFlexibilityEducationBody = y),
      (l.getCostPerResultGoalHelpTextWithSuggestedGoal = b),
      (l.getCostPerResultGoalHelpText = v),
      (l.getROASModeExpectationMessage = S),
      (l.getIncrementalAttributionDisabledTooltipText = R),
      (l.getLockedAfterPublishTooltipText = L),
      (l.getModeBasedBiddingDisabledMessage = E),
      (l.getCostBiddingModeLabel = k),
      (l.getModePGDLabel = I),
      (l.formatWithModeLabel = T),
      (l.formatWithBidStrategyPrefix = D),
      (l.getBiddingGoalsHelpText = x),
      (l.getBiddingGoalsLabel = $));
  },
  226,
);
