__d(
  "AdsCFLinkClicksCampaignPlugin",
  [
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAccountBatchLoadedDataActionFlux",
    "AdsAccountStore",
    "AdsBwIUtils",
    "AdsBwPCampaignMutationUtils",
    "AdsCFCPASBudgetUtils",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignGroupLVACardUtils",
    "AdsMutators",
    "AdsPlacementEligibilityInfoUtils",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingPGDIndividualSettingUtils",
    "WAMOUnknownAgeUtils",
    "adsAdvertiserProfileMessageMarketingActivationStatusBootloadedSelector",
    "adsCampaignMessageMarketingLiquidityDynamicDefaultsBootloadedSelector",
    "isAdsConversionLocationCoveragefix",
    "maybeApplyConversionLocations",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "link-clicks",
        pivots: { objective: r("AdsAPIObjectives").LINK_CLICKS },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set([
            o("AdsAccountBatchLoadedDataActionFlux").actionType,
            r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
          ]);
        },
        calculateDependencies: function (t, n) {
          var e,
            a,
            i,
            l,
            s,
            u = Array.from(
              ((e = n == null ? void 0 : n.special_ad_categories) != null
                ? e
                : []
              ).values(),
            ),
            c = r("AdsAccountStore").getSelectedAccount().getValue(),
            d = o(
              "AdsPlacementEligibilityInfoUtils",
            ).buildEligibilityInformationFromCampaignSpec(
              t,
              n.buying_type,
              c == null ? void 0 : c.capabilities,
              n.objective,
              void 0,
              (a = t.promoted_object) == null ? void 0 : a.object_store_url,
              void 0,
              void 0,
              c,
              n.buy_with_integration_partner,
              n.buy_with_prime_type,
              void 0,
              (i = n.special_ad_categories) == null ? void 0 : i.toArray(),
              n.is_opted_into_experiments,
              n.campaign_group_creation_source,
              void 0,
              void 0,
              void 0,
              void 0,
              (l = n.special_ad_category_country) == null
                ? void 0
                : l.toArray(),
            ),
            m =
              (s = r(
                "adsAdvertiserProfileMessageMarketingActivationStatusBootloadedSelector",
              )().getValue()) != null
                ? s
                : !1,
            p = m
              ? r(
                  "adsCampaignMessageMarketingLiquidityDynamicDefaultsBootloadedSelector",
                )()
              : null;
          return {
            account: c,
            campaignGroup: n,
            eligibilityInfo: d,
            regulatedCategories: u,
            isMessageMarketingActivated: m,
            messageMarketingDynamicDefaults: p,
            objective: n.objective,
          };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e = n.account,
            a = n.campaignGroup,
            i = n.eligibilityInfo,
            l = n.isMessageMarketingActivated,
            s = n.messageMarketingDynamicDefaults,
            u = n.objective,
            c = n.regulatedCategories,
            d = o("AdsAPICampaignRecordUtils").getPromotedObjectType(
              r("AdsAPIObjectives").LINK_CLICKS,
              t,
            );
          return o("AdsMutators").chain(
            function (e) {
              return o(
                "AdsCFCampaignUtils",
              ).maybeApplyAdvantageAudienceCampaignMutations(
                e,
                c,
                a.buying_type,
              );
            },
            function (t) {
              return e && o("AdsBwIUtils").isBwICampaignGroup(a)
                ? o("AdsBwPCampaignMutationUtils").enableBwPForTraffic(
                    t,
                    a,
                    e,
                    i,
                  )
                : t;
            },
            function (t) {
              return o(
                "AdsTargetingAccountControlInfoUtils",
              ).maybeApplyDefaultBusinessConstraints(e, t, c);
            },
            function (t) {
              return o(
                "AdsTargetingPGDIndividualSettingUtils",
              ).maybeApplyTargetingAutomationIndividualSetting(e, t, u, c);
            },
            function (e) {
              return o(
                "AdsCFCampaignUtils",
              ).maybeApplyMessageMarketingDefaultSettings(a, e, i, l, s);
            },
            function (e) {
              return o(
                "isAdsConversionLocationCoveragefix",
              ).isAdsConversionLocationCoveragefix()
                ? o(
                    "maybeApplyConversionLocations",
                  ).maybeApplyConversionLocations(e, d)
                : e;
            },
            function (t) {
              return o("WAMOUnknownAgeUtils").MaybeOptInUserAgeUnknownForCFOnly(
                e == null ? void 0 : e.account_id,
                i,
                t,
              );
            },
            function (t) {
              return o(
                "AdsCampaignGroupLVACardUtils",
              ).isEligibleForCampaignGroupLVACard()
                ? o("AdsCFCampaignUtils").maybeApplyLVAOptimizedSettings(
                    e,
                    t,
                    u,
                    a,
                  )
                : t;
            },
            function (t) {
              return o("AdsCFCPASBudgetUtils").maybeApplyCPASBudgetDefaults(
                e,
                t,
                a,
              );
            },
          )(t);
        },
      }),
      s = e;
    l.default = s;
  },
  98,
);
