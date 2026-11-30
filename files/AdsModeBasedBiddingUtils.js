__d(
  "AdsModeBasedBiddingUtils",
  [
    "AdsAPIBidStrategies",
    "AdsAPICostBiddingModes",
    "AdsAPIOptimizationGoals",
    "AdsCampaignRecordAccessors",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("justknobx")._("4051") ? !1 : r("gkx")("22307");
    }
    function s(e, t) {
      return (
        t === void 0 && (t = []),
        e !== r("AdsAPIBidStrategies").COST_CAP &&
        e !== r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS
          ? !1
          : !t.some(function (t) {
              return u(t, e);
            }) || r("justknobx")._("7782")
      );
    }
    function u(e, t) {
      return (
        e !== r("AdsAPIOptimizationGoals").VALUE &&
        t === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS
      );
    }
    function c(t, n, o) {
      return (
        o === void 0 && (o = null),
        e()
          ? s(t, n)
            ? !0
            : s(t) && o != null && o !== r("AdsAPICostBiddingModes").NONE
          : !1
      );
    }
    function d(e, t, n) {
      var o = r("AdsCampaignRecordAccessors").cost_bidding_mode.get(e);
      if (!s(t, [n])) {
        if (o != null) {
          var a;
          return ((a = {}), (a.cost_bidding_mode = null), a);
        }
        return {};
      }
      return {};
    }
    function m(e, t) {
      var n = r("AdsCampaignRecordAccessors").cost_bidding_mode.get(e);
      return n == null ||
        n === r("AdsAPICostBiddingModes").NONE ||
        s(t, [e.optimization_goal])
        ? e
        : r("AdsCampaignRecordAccessors").cost_bidding_mode.set(
            r("AdsAPICostBiddingModes").NONE,
            e,
          );
    }
    function p(t) {
      return e()
        ? r("AdsCampaignRecordAccessors").cost_bidding_mode.delete(t)
        : t;
    }
    function _(t) {
      return e() ? t.delete("cost_bidding_mode") : t;
    }
    function f() {
      return r("justknobx")._("5501");
    }
    function g(e, t) {
      var n,
        r = Math.max(
          (n = e == null ? void 0 : e.getValues().length) != null ? n : 0,
          t.getValues().length,
        );
      return Array.from({ length: r }).some(function (n, r) {
        var o, a;
        return h(
          (o = e == null ? void 0 : e.getValueForIndex(r)) != null ? o : !0,
          (a = t.getValueForIndex(r)) != null ? a : null,
        );
      });
    }
    function h(e, t) {
      return !f() || e
        ? !1
        : t != null && t !== r("AdsAPICostBiddingModes").NONE;
    }
    ((l.isModeBasedBiddingEnabled = e),
      (l.isBidStrategyEligibleForModeBasedBidding = s),
      (l.isCORoasBiddingShape = u),
      (l.shouldShowModeBasedBiddingTiles = c),
      (l.getDefaultCostBiddingModeFields = d),
      (l.clearIneligibleCostBiddingMode = m),
      (l.maybeDeleteCostBiddingMode = p),
      (l.maybeDeleteCostBiddingModeDeliverySpec = _),
      (l.isCostBiddingModeLockedAfterPublish = f),
      (l.shouldLockCostBiddingModeForBulkValues = g),
      (l.shouldLockCostBiddingMode = h));
  },
  98,
);
