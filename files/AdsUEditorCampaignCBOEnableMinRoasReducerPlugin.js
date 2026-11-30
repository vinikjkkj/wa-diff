__d(
  "AdsUEditorCampaignCBOEnableMinRoasReducerPlugin",
  [
    "AdsAPIBidConstraintSource",
    "AdsCampaignGroupBudgetMutationUtils",
    "AdsCampaignRecordAccessors",
    "AdsL3BiddingUtils",
    "AdsMutators",
    "AdsRoasPlusPlusGoalMapping",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignGroupEnableMinRoasActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "adsUEditorAccountSelector",
    "immutable",
    "isRoasPlusPlusMixVolumeAndValueCampaign",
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
                    ).setValueOptimizationForAppInstallCampaign(n, e);
                  },
                  function (e) {
                    var t;
                    return o(
                      "isRoasPlusPlusMixVolumeAndValueCampaign",
                    ).isRoasPlusPlusMixVolumeAndValueCampaign(
                      e.optimization_goal,
                      (t = r(
                        "AdsCampaignRecordAccessors",
                      ).value_volume_setting.get(e)) == null
                        ? void 0
                        : t.get("setting_type"),
                    )
                      ? r(
                          "AdsCampaignRecordAccessors",
                        ).value_volume_setting.set(
                          r("immutable").fromJS(
                            o(
                              "AdsRoasPlusPlusGoalMapping",
                            ).getValueVolumeSettingForRoasPlusPlusTile(
                              "maximize_value",
                            ),
                          ),
                          e,
                        )
                      : e;
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).maybeResetBillingEvent(n, e, a);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).maybeResetFrequencyControlSpecs(a, n, e);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).setDefaultMinRoasBidConstraints(e);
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
                          r("AdsCampaignRecordAccessors").bid_constraints
                            .delete,
                        )(e)
                      : e;
                  },
                  r("AdsCampaignRecordAccessors").bid_amount.delete,
                  r("AdsCampaignRecordAccessors").cost_bidding_mode.delete,
                )(e);
              },
            );
          },
          o("AdsUEditorCampaignGroupEnableMinRoasActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
