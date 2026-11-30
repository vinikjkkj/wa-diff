__d(
  "AdsL3BiddingUtils",
  [
    "AdsAPIBidConstraintSource",
    "AdsAPIBidStrategies",
    "AdsAPICampaignGroupRecordUtils",
    "AdsCampaignRecordAccessors",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return s()
        ? r("AdsCampaignRecordAccessors").bid_constraint_source.set(
            r("AdsAPIBidConstraintSource").NONE,
            e,
          )
        : e;
    }
    function s() {
      return r("gkx")("19566");
    }
    function u(e, t) {
      var n =
          e === r("AdsAPIBidStrategies").COST_CAP ||
          e === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS,
        o = t !== "CAMPAIGN_FLEX_BUDGET";
      return n && o;
    }
    function c(e) {
      var t = e.getValues();
      return t.length === 0
        ? !1
        : t.every(function (e) {
              return e === r("AdsAPIBidConstraintSource").INHERITED;
            })
          ? !0
          : t.every(function (e) {
                return e !== r("AdsAPIBidConstraintSource").INHERITED;
              })
            ? !1
            : "indeterminate";
    }
    function d(e) {
      var t = e.bid_constraints,
        n =
          (t == null ? void 0 : t.cpa_average_target) != null ||
          (t == null ? void 0 : t.roas_average_floor) != null;
      return n &&
        o("AdsAPICampaignGroupRecordUtils").hasBudget(e) &&
        u(e.bid_strategy, e.budget_strategy) &&
        s()
        ? r("AdsAPIBidConstraintSource").INHERITED
        : null;
    }
    function m(e, t) {
      if (r("AdsCampaignRecordAccessors").bid_constraint_source.get(e) != null)
        return e;
      var n = d(t);
      if (n == null) return e;
      var o = r("AdsCampaignRecordAccessors").bid_constraint_source.set(n, e);
      return n === r("AdsAPIBidConstraintSource").INHERITED
        ? r("AdsCampaignRecordAccessors").bid_constraints.delete(
            r("AdsCampaignRecordAccessors").bid_amount.delete(o),
          )
        : o;
    }
    ((l.maybeResetBidConstraintSource = e),
      (l.isL3BiddingEnabled = s),
      (l.isCampaignGroupEligibleForL3Bidding = u),
      (l.getIsInheritedFromCampaignGroup = c),
      (l.getNewCampaignBidConstraintSource = d),
      (l.maybeInheritCampaignGroupBidConstraintSource = m));
  },
  98,
);
