__d(
  "AdsCostStrategyUtils",
  [
    "$InternalEnum",
    "AdsAPIBidStrategies",
    "AdsAPIOptimizationGoals",
    "AdsBidControlType",
    "AdsBidGuidanceV2Strings",
    "AdsCostCapExtraOptimizationGoals",
    "ClickToMessageCTMPerformanceFeatureGating",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
        "BID_CELL",
        "BILLING_EVENT",
        "OPTIMIZATION_MUTATION",
      ]),
      s = Object.values(r("AdsCostCapExtraOptimizationGoals"));
    function u(e, t) {
      var n = !1,
        o = !1;
      switch (e) {
        case r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP:
          ((n = !0), (o = !1));
          break;
        case r("AdsAPIBidStrategies").COST_CAP:
        case r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP:
        case r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS:
          ((n = !1), (o = !1));
          break;
        case r("AdsAPIBidStrategies").TARGET_COST:
          ((n = !1), (o = !0));
          break;
      }
      return { MappedIsAutobid: n, MappedIsAveragePricePacing: o };
    }
    function c(e, t) {
      return e === !0
        ? r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP
        : t === !0
          ? r("AdsAPIBidStrategies").TARGET_COST
          : r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP;
    }
    function d(e) {
      switch (e) {
        case r("AdsBidGuidanceV2Strings").CostCapReportingCellLabel:
          return r("AdsBidGuidanceV2Strings").ControlCurrencyInputCostGoalLabel;
        case r("AdsBidGuidanceV2Strings").BidCapReportingCellLabel:
          return r("AdsBidGuidanceV2Strings")
            .ControlCurrencyInputBidControlLabel;
        default:
          return e;
      }
    }
    function m(e) {
      var t = [];
      switch (e) {
        case r("AdsBidControlType").AUTO_BID_ONLY:
          t = [r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP];
          break;
        case r("AdsBidControlType").AVERAGE_BID_ONLY:
          t = [r("AdsAPIBidStrategies").TARGET_COST];
          break;
        case r("AdsBidControlType").MANUAL_BID_ONLY:
        case r("AdsBidControlType").MAXIMUM_BID_ONLY:
          t = [r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP];
          break;
        default:
          t = [
            r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP,
            r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP,
          ];
          break;
      }
      return t;
    }
    function p(e, t, n) {
      var a = s.includes(t),
        i = t === r("AdsAPIOptimizationGoals").REACH,
        l =
          t === r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION &&
          o(
            "ClickToMessageCTMPerformanceFeatureGating",
          ).enableCostCapForPurchaseOptimization(n);
      return e || a || i || l;
    }
    ((l.BidStrategyEventSource = e),
      (l.getBidLegacyFieldsValueByBidStrategy = u),
      (l.getBidStrategyByLegacyFields = c),
      (l.bidTypeToBidControl = d),
      (l.convertBidControlTypeToBidStrategy = m),
      (l.isEligibleForCostCap = p));
  },
  98,
);
