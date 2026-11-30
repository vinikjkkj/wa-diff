__d(
  "AdsDeliveryContainerUtils",
  [
    "invariant",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsBulkValueUtils",
    "AdsDeliverySpecBulkConverter",
    "AdsEmptyValue",
    "AdsInterfacesLogger",
    "AdsMixedValue",
    "AdsPlacementAPISpecReaderUtils",
    "AdsPromotedObjectTypes",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      var n = parseFloat(String(e)) || 0,
        r = parseFloat(String(t)) || 0;
      return (
        !(n > 0 && r > 0) || s(0, 2060),
        n > 0 ? "daily" : r > 0 ? "lifetime" : null
      );
    }
    function u(e) {
      r("AdsInterfacesLogger").log(
        { eventName: e },
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
      );
    }
    function c(e) {
      r("AdsInterfacesLogger").log(
        { eventName: e + "_mounted" },
        r("AdsInterfacesLogger").LOG_TYPE_PRIMARY_APP,
      );
    }
    function d(e) {
      return o("AdsBulkValueUtils").mapBulkValue(
        e.get("daily_budget", r("AdsEmptyValue").instance()),
        function (e) {
          return parseInt(String(e), 10);
        },
      );
    }
    function m(e) {
      return o("AdsBulkValueUtils").mapBulkValue(
        e.get("lifetime_budget", r("AdsEmptyValue").instance()),
        function (e) {
          return parseInt(String(e), 10);
        },
      );
    }
    function p(e) {
      var t = m(e),
        n = d(e),
        o = t instanceof r("AdsEmptyValue") && n instanceof r("AdsEmptyValue"),
        a =
          o ||
          (t instanceof r("AdsMixedValue") &&
            t.getValues().includes(void 0) &&
            n instanceof r("AdsMixedValue") &&
            n.getValues().includes(void 0));
      return { all: o, some: a };
    }
    function _(e) {
      var t = e.get("targeting");
      return t
        ? o(
            "AdsPlacementAPISpecReaderUtils",
          ).convertBulkTargetingSpecToPlacementSpecs(
            o("AdsDeliverySpecBulkConverter").toBulkJSSpec(t),
          )
        : [];
    }
    function f(e) {
      switch (e) {
        case "CREATE_FLOW":
          return "delivery-container";
        case "BUDGET_SCHEDULE":
          return "delivery-container-budget-schedule";
        case "OPTIMIZATION":
          return "delivery-container-optimization";
        case "UNIFIED_EDITOR":
          return "delivery-container-unified";
      }
      return "delivery-container";
    }
    function g(e, t) {
      return !(
        e !== r("AdsAPIObjectives").VIDEO_VIEWS ||
        t !== r("AdsAPIOptimizationGoals").VIDEO_VIEWS
      );
    }
    function h(e, t, n) {
      return (
        e === r("AdsAPIObjectives").CONVERSIONS &&
        t === r("AdsAPIOptimizationGoals").VALUE &&
        (n === r("AdsPromotedObjectTypes").MOBILE_APP ||
          n === r("AdsPromotedObjectTypes").PIXEL)
      );
    }
    ((l.determineBudgetType = e),
      (l.logDeliveryActionLegacy = u),
      (l.logDeliveryImpressionLegacy = c),
      (l.getDailyBudget = d),
      (l.getLifetimeBudget = m),
      (l.hasCampaignGroupBudget = p),
      (l.getPlacementAPISpecs = _),
      (l.getWebdriverTestID = f),
      (l.isEligibleForVVDeprecationChange = g),
      (l.isConversionsRoasOptimization = h));
  },
  98,
);
