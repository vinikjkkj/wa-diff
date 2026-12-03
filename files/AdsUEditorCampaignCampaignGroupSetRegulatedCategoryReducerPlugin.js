__d(
  "AdsUEditorCampaignCampaignGroupSetRegulatedCategoryReducerPlugin",
  [
    "AdsAPICampaignGoalRecord",
    "AdsCampaignGoalMutationUtils",
    "AdsCampaignRecordAccessors",
    "AdsEditingCampaignEditorContext",
    "AdsMutators",
    "AdsRegulatedCategory",
    "AdsSmartAppPromotionUtils",
    "AdsSpecialAdCategoryMutateCampaignTargeting",
    "AdsUEditorCampaignAdObjectsUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignGroupSetRegulatedCategoryActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AutomatedShoppingAdsConstants",
    "adsCreateStoreSelector",
    "adsRegulatedCategoryIsHECRegulatedCategory",
    "adsTargetingRelaxationRolloutSelectors",
    "adsUEditorAccountSelector",
    "areEqual",
    "gkx",
    "handleMarketingMessagesSACCampaignUpdate",
    "ifRequired",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = r("adsCreateStoreSelector")(
        function (e) {
          var t = e.selectedCampaignsSelector;
          return t.getStores();
        },
        function (t) {
          return r("ifRequired")(
            "adsUEditorCampaignAdvisoryMinAgeStateSelector",
            function (e) {
              return e(t);
            },
          );
        },
        { name: i.id + ".minAgeStateSelector" },
      ),
      d = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            campaignGroupMap: (s = o(
              "AdsUEditorCampaignSelectors",
            )).adObjectsList.mapTransform(
              (u = o("AdsUEditorCampaignGroupAdObjectsUtils")).getCampaignGroup,
            ),
            campaignIDToBuyingTypeMap: s.adObjectsList.mapTransform(
              u.getBuyingType,
            ),
            campaignIDToObjectiveMap: s.adObjectsList.mapTransform(
              u.getObjective,
            ),
            campaignIDToRegulatedCategoriesMap: s.adObjectsList.mapTransform(
              u.getRegulatedCategories,
            ),
            campaignIdToTargetingOptimisationMap: s.adObjectsList.mapTransform(
              o("AdsUEditorCampaignAdObjectsUtils")
                .getCampaignTargetingOptimization,
            ),
            eligibilityInformationMap: s.eligibilityInformationMap,
            minAgeState: c,
          },
          function (t, n, a) {
            var i,
              l = a.account,
              s = a.campaignGroupMap,
              u = a.campaignIDToBuyingTypeMap,
              c = a.campaignIDToObjectiveMap,
              d = a.campaignIDToRegulatedCategoriesMap,
              m = a.campaignIdToTargetingOptimisationMap,
              p = a.eligibilityInformationMap,
              _ = a.minAgeState;
            if (n.campaignIDs == null) return t;
            var f = (i = n.campaignIDs) != null ? i : [],
              g = n.regulatedCategories.some(
                r("adsRegulatedCategoryIsHECRegulatedCategory"),
              ),
              h = !r("justknobx")._("8851"),
              y = t;
            return (
              g &&
                h &&
                (y = o("AdsMutators").mutateEach(y, f, function (e) {
                  return e.get("campaign_goal") == null
                    ? e
                    : o(
                        "AdsCampaignGoalMutationUtils",
                      ).clearIrrelevantCampaignGoalSubFields(
                        r("AdsCampaignRecordAccessors").campaign_goal.type.set(
                          0,
                          e,
                        ),
                        0,
                      );
                })),
              n.shouldTuneAudiences === !0 &&
                !(e || (e = r("areEqual")))(n.regulatedCategories, [
                  r("AdsRegulatedCategory").NONE,
                ]) &&
                n.regulatedCategories.length > 0 &&
                n.selectedCountries.length > 0 &&
                (y = o(
                  "AdsSpecialAdCategoryMutateCampaignTargeting",
                ).AdsSpecialAdCategoryMutateCampaignTargeting(
                  y,
                  l.account_id,
                  f,
                  n.hostID,
                  n.regulatedCategories,
                  n.selectedCountries,
                  {
                    account: l,
                    campaignIDToObjectiveMap: c,
                    campaignIDToRegulatedCategoriesMap: d,
                    campaignIDToBuyingTypeMap: u,
                    campaignIdToTargetingOptimisationMap: m,
                    enableAutomationForPharmaAdvertiser: o(
                      "adsTargetingRelaxationRolloutSelectors",
                    ).passesEnableAutomationForPharmaAdvertiser(),
                    eligibilityInformationMap: p,
                  },
                )),
              o("AdsMutators").mutateEach(y, f, function (t, a) {
                var i = t;
                if (
                  !(e || (e = r("areEqual")))(n.regulatedCategories, [
                    r("AdsRegulatedCategory").NONE,
                  ])
                ) {
                  var l = r(
                    "AdsCampaignRecordAccessors",
                  ).existing_customer_budget_percentage.get(t);
                  l == null ||
                    l ===
                      o("AutomatedShoppingAdsConstants")
                        .EXISTING_CUSTOMERS_BUDGET_PERCENTAGE_FOR_HEC ||
                    (i = r(
                      "AdsCampaignRecordAccessors",
                    ).existing_customer_budget_percentage.set(
                      o("AutomatedShoppingAdsConstants")
                        .EXISTING_CUSTOMERS_BUDGET_PERCENTAGE_FOR_HEC,
                      i,
                    ));
                }
                var u = g && n.selectedCountries.includes("US");
                if (_ != null) {
                  var c = s.get(a);
                  c != null &&
                    (i = o(
                      "AdsSmartAppPromotionUtils",
                    ).setAdvisoryMinAgeTargetingSpec(
                      c,
                      i,
                      g,
                      _.hasCustomAudienceExclusion,
                      _.appDestinationDataMinAge,
                      _.appSettingsMinAge,
                      _.accountSettingsMinAge,
                      _.aacAccountControlEligible,
                      _.countries,
                      _.locales,
                    ));
                }
                if (
                  (g &&
                    !h &&
                    i.get("campaign_goal") != null &&
                    (i = i.set(
                      "campaign_goal",
                      new (r("AdsAPICampaignGoalRecord"))({ type: 0 }),
                    )),
                  u &&
                    !r("gkx")("26063") &&
                    r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.value_semantic_type.get(i) ===
                      "LIFETIME_VALUE" &&
                    (i = r(
                      "AdsCampaignRecordAccessors",
                    ).promoted_object.value_semantic_type.set(null, i)),
                  n.shouldUpdateMarketingMessagesSettings === !0)
                ) {
                  var d,
                    m =
                      (d = p == null ? void 0 : p.get(a)) != null
                        ? d
                        : o(
                            "AdsUEditorCampaignSelectors",
                          ).eligibilityInformationSelector(
                            r("AdsEditingCampaignEditorContext"),
                          );
                  i = o(
                    "handleMarketingMessagesSACCampaignUpdate",
                  ).handleMarketingMessagesSACCampaignUpdate(
                    i,
                    a,
                    n.hostID,
                    m,
                    !0,
                  );
                }
                return i;
              })
            );
          },
          r("AdsUEditorCampaignGroupSetRegulatedCategoryActionFlux").actionType,
        ),
      },
      m = d;
    l.default = m;
  },
  98,
);
