__d(
  "AdsUEditorCampaignUnifiedCreationUpdateBudgetDefaultReducerPlugin",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignMutatorUtils",
    "AdsEditingCampaignEditorContext",
    "AdsMutators",
    "AdsUEditorAdgroupUnifiedCreationUpdateDefaultHeadlineAndBudgetActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorMessagingDestinationUtils",
    "CTMAdsOptimizationStoreUtils",
    "CTXDynamicBudgetNonCBOUtils",
    "ClickToMessageCTMAdoptionFeatureGating",
    "ClickToMessageCTWAFeatureGating",
    "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
    "adsUEditorScheduleDFOCBOBudgetResetForCampaigns",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsUEditorCampaignSelectors").adObjectsList.mapTransform(
        function (e) {
          var t = e.campaignGroup;
          return t;
        },
      ),
      s = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            budgetDefaultParams: o(
              "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
            ).shouldEnableCTXBudgetDurationDefaultQEParamsSelector,
            campaignGroupsByCampaignID: e,
          },
          function (e, t, n) {
            var a = n.budgetDefaultParams,
              i = n.campaignGroupsByCampaignID;
            return (
              t.previousDestinationType !== t.destinationType &&
                r("adsUEditorScheduleDFOCBOBudgetResetForCampaigns")({
                  campaignGroupsByCampaignID: i,
                  campaignIDs: t.campaignIDs,
                  campaignsByID: e,
                  destinationType: t.destinationType,
                  hostID: t.hostID,
                }),
              o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
                if (
                  (t.destinationType === r("AdCampaignDestination").MESSENGER &&
                    o(
                      "CTMAdsOptimizationStoreUtils",
                    ).getIsPhase2PurchaseConversionsOptimizationEligible(
                      t == null ? void 0 : t.pageID,
                    )) ||
                  (e.optimization_goal !==
                    r("AdsAPIOptimizationGoals").CONVERSATIONS &&
                    e.optimization_goal !==
                      r("AdsAPIOptimizationGoals").LINK_CLICKS)
                )
                  return e;
                if (t.previousDestinationType !== t.destinationType) {
                  var n = o(
                      "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
                    ).shouldEnableCTXBudgetDurationDefaultQEParamsSelector(
                      r("AdsEditingCampaignEditorContext"),
                    ),
                    i = n.account,
                    l = n.isCBOEnabled,
                    s = n.isCreationPackageEnabled,
                    u = n.objective,
                    c = n.optimizationGoal,
                    d = o(
                      "ClickToMessageCTMAdoptionFeatureGating",
                    ).eligibleCTXAMSABRZOCombinedBudgetGuidance(
                      l,
                      t.destinationType,
                      c,
                    ),
                    m =
                      o(
                        "ClickToMessageCTWAFeatureGating",
                      ).isEligibleForCTXOptimizationGoal(u, c) &&
                      o(
                        "CTXDynamicBudgetNonCBOUtils",
                      ).enableCTXDynamicBudgetRecommendationNonCBO(
                        !1,
                        "UpdateBudgetReducerPlugin",
                      );
                  if (
                    d &&
                    (s
                      ? o(
                          "ClickToMessageCTMAdoptionFeatureGating",
                        ).enableCTXAMSABRZOWithWACombinedBudgetGuidanceCreationPackagesQE(
                          !1,
                        )
                      : r("isTruthy")(u) &&
                        (o(
                          "ClickToMessageCTMAdoptionFeatureGating",
                        ).enableCTXAMSABRZOWithWACombinedBudgetGuidanceQE(
                          !1,
                          "CTXAMSABRZOCombinedBudgetGuidance",
                          "AdsUEditorCampaignUnifiedCreationUpdateBudgetDefaultReducerPlugin",
                        ) ||
                          m))
                  ) {
                    var p = o(
                      "AdsUEditorMessagingDestinationUtils",
                    ).getPromotedObjectTypeForDestination(t.destinationType);
                    return o(
                      "AdsCampaignMutatorUtils",
                    ).setDefaultBudgetForCampaign(
                      i,
                      e,
                      r("AdsAPIObjectives").MESSAGES,
                      p,
                      a.objective,
                      !0,
                    );
                  }
                  var _ = o(
                    "AdsUEditorMessagingDestinationUtils",
                  ).getPromotedObjectTypeForDestination(t.destinationType);
                  return o(
                    "AdsCampaignMutatorUtils",
                  ).setDefaultBudgetForCampaign(
                    i,
                    e,
                    r("AdsAPIObjectives").MESSAGES,
                    _,
                    a.objective,
                    !0,
                  );
                }
                return e;
              })
            );
          },
          r(
            "AdsUEditorAdgroupUnifiedCreationUpdateDefaultHeadlineAndBudgetActionFlux",
          ).actionType,
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
