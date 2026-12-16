__d(
  "AdsCTVSwitchRestrictionUtils",
  ["AdsAPIObjectives", "AdsPromotedObjectTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t, n;
      return (t =
        (n = e.ctvPlacementEligibility) == null
          ? void 0
          : n.forecast_feature_restrictions) != null
        ? t
        : null;
    }
    function s(t) {
      var n;
      return (n = e(t)) == null ? void 0 : n.eligible_optimization_goals;
    }
    function u(t) {
      var n;
      return (n = e(t)) == null ? void 0 : n.eligible_delivery_types;
    }
    function c(t) {
      var n,
        o = [],
        a = e(t);
      ((a == null ? void 0 : a.is_ab_test_eligible) === !1 &&
        (t.lightWeightSplitTest != null || t.isOptedIntoExperiments === !0) &&
        o.push("ab_test"),
        (a == null ? void 0 : a.is_target_frequency_eligible) === !1 &&
          t.isTargetFrequencyInAuctionEnabled === !0 &&
          o.push("target_frequency"),
        (a == null ? void 0 : a.is_dynamic_creative_eligible) === !1 &&
          t.containsDCO === !0 &&
          o.push("dynamic_creative"));
      var i =
        (n = t.ctvPlacementEligibility) == null
          ? void 0
          : n.eligible_buying_types;
      t.buyingType != null &&
        i != null &&
        i.length > 0 &&
        !i.includes(t.buyingType) &&
        o.push("buying_type");
      var l =
          t.promotedObjectType === r("AdsPromotedObjectTypes").PRODUCT_SET
            ? t.conversionLocations
            : t.promotedObjectType,
        u = a == null ? void 0 : a.eligible_conversion_locations;
      l != null &&
        l !== r("AdsPromotedObjectTypes").NONE &&
        u != null &&
        u.length > 0 &&
        !u.includes(l) &&
        o.push("conversion_location");
      var c = s(t);
      return (
        t.optimizationGoal != null &&
          c != null &&
          c.length > 0 &&
          !c.includes(t.optimizationGoal) &&
          o.push(
            t.objective === r("AdsAPIObjectives").OUTCOME_AWARENESS
              ? "performance_goal_awareness"
              : "performance_goal",
          ),
        o
      );
    }
    ((l.getCTVSwitchFeatureRestrictions = e),
      (l.getEligibleCTVOptimizationGoals = s),
      (l.getEligibleCTVDeliveryTypes = u),
      (l.getCTVSettingIncompatibilities = c));
  },
  98,
);
