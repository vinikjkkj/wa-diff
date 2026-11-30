__d(
  "AdsUEditorCampaignCBOEnableCostCapReducerPlugin",
  [
    "AdsAPIBidConstraintSource",
    "AdsAPIBillingEvents",
    "AdsCampaignGroupBudgetMutationUtils",
    "AdsCampaignRecordAccessors",
    "AdsL3BiddingUtils",
    "AdsMutators",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignGroupEnableCostCapDataActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "adsUEditorAccountSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            campaignIDToCampaignGroupMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
          },
          function (e, t, n) {
            var a = n.account,
              i = n.campaignIDToCampaignGroupMap;
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              function (e, t) {
                var n = i.get(t);
                if (n == null) return e;
                var l =
                  o("AdsL3BiddingUtils").getNewCampaignBidConstraintSource(n);
                return o("AdsMutators").chain(
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).maybeResetOptimizationGoal(a, n, e);
                  },
                  r("AdsCampaignRecordAccessors").billing_event.set(
                    r("AdsAPIBillingEvents").IMPRESSIONS,
                  ),
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).setDefaultBidAmount(a, n, e);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).resetAttributionSpec(a, n, e);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).maybeClearValueAdjustmentRuleCollectionID(n, e);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).maybeResetStandardAttributionType(n, e);
                  },
                  function (e) {
                    return l === r("AdsAPIBidConstraintSource").INHERITED
                      ? o("AdsMutators").chain(
                          r(
                            "AdsCampaignRecordAccessors",
                          ).bid_constraint_source.set(
                            r("AdsAPIBidConstraintSource").INHERITED,
                          ),
                          r("AdsCampaignRecordAccessors").bid_amount.delete,
                        )(e)
                      : e;
                  },
                  r("AdsCampaignRecordAccessors").bid_constraints.delete,
                )(e);
              },
            );
          },
          o("AdsUEditorCampaignGroupEnableCostCapDataActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
