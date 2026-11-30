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
      var e = u.jsx(r("AdsLearnMore.react"), {
        cmsID: o("AdsUnificationConversionContent").COST_PER_RESULT_GOAL_CMS_ID,
        label: s._(/*BTDS*/ ""),
      });
      return o("AdsBiddingGuidanceUtils").isBiddingGuidanceEnabled()
        ? s._(/*BTDS*/ "", [s._param("cost per result goal link", e)])
        : s._(/*BTDS*/ "", [s._param("cost per result goal link", e)]);
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      return s._(/*BTDS*/ "", [s._param("formatted ROAS value", e)]);
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v() {
      return s._(/*BTDS*/ "");
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S(e) {
      return e === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    function R(e, t, n) {
      return n ? v() : t ? S(e) : void 0;
    }
    function L(e) {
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
    function E(e) {
      return o("AdsBulkValueUtils").isMixedValue(e)
        ? x()
        : L(o("AdsBulkValueUtils").getUniformValue(e));
    }
    function k(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [
            s._param("value", e),
            s._param("bidding mode label", t),
          ]);
    }
    k.displayName = k.name + " [from " + i.id + "]";
    function I(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [s._param("bid strategy", t), s._param("value", e)]);
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T() {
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
    T.displayName = T.name + " [from " + i.id + "]";
    function D() {
      return s._(/*BTDS*/ "");
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x() {
      return s._(/*BTDS*/ "");
    }
    ((x.displayName = x.name + " [from " + i.id + "]"),
      (l.getGoalFlexibilityTitle = c),
      (l.getGoalFlexibilityCheckboxLabel = d),
      (l.getGoalFlexibilityCheckboxDescription = m),
      (l.getGoalFlexibilityTooltipText = _),
      (l.getGoalFlexibilityResultsHeading = f),
      (l.getGoalFlexibilityResultsBody = g),
      (l.getGoalFlexibilityEducationHeading = h),
      (l.getGoalFlexibilityEducationBody = y),
      (l.getCostPerResultGoalHelpText = C),
      (l.getROASModeExpectationMessage = b),
      (l.getIncrementalAttributionDisabledTooltipText = v),
      (l.getLockedAfterPublishTooltipText = S),
      (l.getModeBasedBiddingDisabledMessage = R),
      (l.getCostBiddingModeLabel = L),
      (l.getModePGDLabel = E),
      (l.formatWithModeLabel = k),
      (l.formatWithBidStrategyPrefix = I),
      (l.getBiddingGoalsHelpText = T),
      (l.getBiddingGoalsLabel = D));
  },
  226,
);
