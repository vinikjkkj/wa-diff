__d(
  "AdsUEditorCampaignCampaignGroupSetRegulatedCategoryReducerPlugin",
  [
    "AdsAPICampaignGoalRecord",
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
              g = t;
            return (
              n.shouldTuneAudiences === !0 &&
                !(e || (e = r("areEqual")))(n.regulatedCategories, [
                  r("AdsRegulatedCategory").NONE,
                ]) &&
                n.regulatedCategories.length > 0 &&
                n.selectedCountries.length > 0 &&
                (g = o(
                  "AdsSpecialAdCategoryMutateCampaignTargeting",
                ).AdsSpecialAdCategoryMutateCampaignTargeting(
                  g,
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
              o("AdsMutators").mutateEach(g, f, function (t, a) {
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
                var u = n.regulatedCategories.some(
                    r("adsRegulatedCategoryIsHECRegulatedCategory"),
                  ),
                  c = u && n.selectedCountries.includes("US");
                if (_ != null) {
                  var d = s.get(a);
                  d != null &&
                    (i = o(
                      "AdsSmartAppPromotionUtils",
                    ).setAdvisoryMinAgeTargetingSpec(
                      d,
                      i,
                      u,
                      _.hasCustomAudienceExclusion,
                      _.appDestinationDataMinAge,
                      _.appSettingsMinAge,
                      _.accountSettingsMinAge,
                      _.aacAccountControlEligible,
                      _.countries,
                      _.locales,
                    ));
                }
                if (u) {
                  var m = i.get("campaign_goal");
                  m != null &&
                    (i = i.set(
                      "campaign_goal",
                      new (r("AdsAPICampaignGoalRecord"))({ type: 0 }),
                    ));
                }
                if (
                  (c &&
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
                  var f,
                    g =
                      (f = p == null ? void 0 : p.get(a)) != null
                        ? f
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
                    g,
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
