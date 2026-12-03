__d(
  "AdsUEditorCampaignCBOEnableMinRoasReducerPlugin",
  [
    "AdsAPIBidConstraintSource",
    "AdsCampaignGroupBudgetMutationUtils",
    "AdsCampaignRecordAccessors",
    "AdsCboAppIaaRoasDraftUtils",
    "AdsL3BiddingUtils",
    "AdsMutators",
    "AdsRoasPlusPlusGoalMapping",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignGroupEnableMinRoasActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AppVOStandardEventUtils",
    "adsCreateSelector",
    "adsUEditorAccountSelector",
    "cr:22753",
    "immutable",
    "isRoasPlusPlusMixVolumeAndValueCampaign",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        (e =
          n("cr:22753") == null
            ? void 0
            : n("cr:22753").appSearchesByCampaignSelector) != null
          ? e
          : r("adsCreateSelector")(
              [],
              function () {
                return new Map();
              },
              { name: i.id },
            ),
      u = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            appSearchesByCampaign: s,
            campaignIDToCampaignGroupMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
          },
          function (e, t, n) {
            var a = n.account,
              i = n.appSearchesByCampaign,
              l = n.campaignIDToCampaignGroupMap;
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              function (e, t) {
                var n,
                  s = l.get(t);
                if (s == null) return e;
                var u =
                    o("AdsL3BiddingUtils").getNewCampaignBidConstraintSource(s),
                  c =
                    o("AdsCboAppIaaRoasDraftUtils").iaaRoasDraftMutations ==
                    null
                      ? void 0
                      : o(
                          "AdsCboAppIaaRoasDraftUtils",
                        ).iaaRoasDraftMutations.getSelectedAppInfo(
                          e,
                          (n = i.get(t)) == null ? void 0 : n.selectedApp,
                        );
                return o("AdsMutators").chain(
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).setValueOptimizationForAppInstallCampaign(
                      s,
                      e,
                      o("AppVOStandardEventUtils").getAppVOEligibleEvents(
                        c == null ? void 0 : c.vo_eligible_app_events,
                        c == null
                          ? void 0
                          : c.is_eligible_for_value_optimization,
                      ),
                      c,
                    );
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
                    ).maybeResetBillingEvent(s, e, a);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).maybeResetFrequencyControlSpecs(a, s, e);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).setDefaultMinRoasBidConstraints(e);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).resetAttributionSpec(a, s, e);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).maybeClearValueAdjustmentRuleCollectionID(s, e);
                  },
                  function (e) {
                    return o(
                      "AdsCampaignGroupBudgetMutationUtils",
                    ).maybeResetStandardAttributionType(s, e);
                  },
                  function (e) {
                    return u === r("AdsAPIBidConstraintSource").INHERITED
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
                  function (e) {
                    var t;
                    return (t =
                      o("AdsCboAppIaaRoasDraftUtils").iaaRoasDraftMutations ==
                      null
                        ? void 0
                        : o(
                            "AdsCboAppIaaRoasDraftUtils",
                          ).iaaRoasDraftMutations.maybeClearCboAppIaaRoasGoal(
                            e,
                            s,
                            c == null ? void 0 : c.store,
                            c == null ? void 0 : c.url,
                          )) != null
                      ? t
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
      c = u;
    l.default = c;
  },
  98,
);
