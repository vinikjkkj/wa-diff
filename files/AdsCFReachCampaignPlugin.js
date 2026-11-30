__d(
  "AdsCFReachCampaignPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsCFCPASBudgetUtils",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignGroupLVACardUtils",
    "AdsCampaignRecordAccessors",
    "AdsDataAtom",
    "AdsPageBatchLoadedDataActionFlux",
    "AdsPageStore",
    "AdsPlacementEligibilityInfoUtils",
    "AdsPromotablePageListBatchLoadedDataActionFlux",
    "AdsSmartDefaultPageUtils",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingPGDIndividualSettingUtils",
    "WAMOStatusAdsManagerUtils",
    "WAMOUnknownAgeUtils",
    "adsCFGetDefaultPageUIState_HACK",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "reach",
        pivots: { objective: r("AdsAPIObjectives").REACH },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set(
            [
              o("AdsPageBatchLoadedDataActionFlux").actionType,
              o("AdsPromotablePageListBatchLoadedDataActionFlux").actionType,
              r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
            ].concat(
              Array.from(
                r(
                  "AdsCFDefaultCampaignPlugin",
                ).getAsyncDefaultSpecGenerationActions(),
              ),
            ),
          );
        },
        calculateDependencies: function (n, a) {
          var t,
            i,
            l,
            s,
            u = r("AdsAccountStore").getSelectedAccount().getValue(),
            c = o("AdsSmartDefaultPageUtils").getPageIDForPromotedObject(
              n,
              r("adsCFGetDefaultPageUIState_HACK")(),
            ),
            d = o("AdsAPICampaignGroupRecordUtils").getBuyingType(a),
            m = Array.from(
              ((t = a == null ? void 0 : a.special_ad_categories) != null
                ? t
                : []
              ).values(),
            ),
            p = o(
              "AdsPlacementEligibilityInfoUtils",
            ).buildEligibilityInformationFromCampaignSpec(
              n,
              a.buying_type,
              u == null ? void 0 : u.capabilities,
              a.objective,
              void 0,
              (i = n.promoted_object) == null ? void 0 : i.object_store_url,
              void 0,
              void 0,
              u,
              a.buy_with_integration_partner,
              a.buy_with_prime_type,
              void 0,
              (l = a.special_ad_categories) == null ? void 0 : l.toArray(),
              a.is_opted_into_experiments,
              a.campaign_group_creation_source,
              void 0,
              void 0,
              void 0,
              void 0,
              (s = a.special_ad_category_country) == null
                ? void 0
                : s.toArray(),
            );
          if (c == null || c === "")
            return {
              account: u,
              regulatedCategories: m,
              buyingType: d,
              campaignGroup: a,
              objective: a.objective,
              eligibilityInfo: p,
            };
          (e || (e = r("AdsDataAtom"))).waitFor([
            r("AdsPageStore").getDispatchToken(),
          ]);
          var _ = r("AdsPageStore").getLoadObject(c).getValue();
          return _
            ? {
                account: u,
                page: _,
                buyingType: d,
                regulatedCategories: m,
                objective: a.objective,
                campaignGroup: a,
                eligibilityInfo: p,
              }
            : {
                account: u,
                regulatedCategories: m,
                buyingType: d,
                campaignGroup: a,
                objective: a.objective,
                eligibilityInfo: p,
              };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e = n.account,
            r = n.buyingType,
            a = n.campaignGroup,
            i = n.eligibilityInfo,
            l = n.objective,
            s = n.page,
            u = n.regulatedCategories;
          return t.withMutations(function (t) {
            return (
              o("AdsCFCampaignUtils").setPageIDForPromotedObject(t, s),
              o(
                "AdsCFCampaignUtils",
              ).maybeApplyAdvantageAudienceCampaignMutations(t, u, r),
              o(
                "AdsTargetingAccountControlInfoUtils",
              ).maybeApplyDefaultBusinessConstraints(e, t, u),
              o(
                "AdsTargetingPGDIndividualSettingUtils",
              ).maybeApplyTargetingAutomationIndividualSetting(e, t, l, u),
              o(
                "AdsCampaignGroupLVACardUtils",
              ).isEligibleForCampaignGroupLVACard() &&
                o("AdsCFCampaignUtils").maybeApplyLVAOptimizedSettings(
                  e,
                  t,
                  l,
                  a,
                ),
              o(
                "WAMOStatusAdsManagerUtils",
              ).isAdAccountEligibleForCTWEBExpansion() &&
                o("WAMOUnknownAgeUtils").MaybeOptInUserAgeUnknownForCFOnly(
                  e == null ? void 0 : e.account_id,
                  i,
                  t,
                ),
              o("AdsCFCPASBudgetUtils").maybeApplyCPASBudgetDefaults(e, t, a),
              t
            );
          });
        },
        __mergeObjectiveSpecificStaticDefaults: function (t, n) {
          var e = o("AdsSmartDefaultPageUtils").getPageIDForPromotedObject(
            t,
            r("adsCFGetDefaultPageUIState_HACK")(),
          );
          if (e == null || e === "") return t;
          var a = t.asMutable();
          return (
            r("AdsCampaignRecordAccessors").promoted_object.page_id.set(e, a),
            a.asImmutable()
          );
        },
      }),
      u = s;
    l.default = u;
  },
  98,
);
