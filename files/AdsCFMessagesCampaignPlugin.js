__d(
  "AdsCFMessagesCampaignPlugin",
  [
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAccountStore",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignRecordAccessors",
    "AdsClickToMessageBudgetGuidanceUtils",
    "AdsEditingCampaignEditorContext",
    "AdsPageBatchLoadedDataActionFlux",
    "AdsPageInstagramAccountStore_RELAY",
    "AdsPageStore",
    "AdsPlacementEligibilityInfoUtils",
    "AdsPromotablePageListBatchLoadedDataActionFlux",
    "AdsSmartDefaultPageUtils",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingPGDIndividualSettingUtils",
    "AdsTargetingSignalReducerUtils",
    "AdsUEditorCampaignInstagramSelectors",
    "AdsValidOptimizationSubEventsLoadedActionFlux",
    "AdsValidOptimizationSubEventsSelector",
    "CallOptimizationGoalGating",
    "ClickToMessageCTMAdoptionFeatureGating",
    "FBLogger",
    "WAMOUnknownAgeUtils",
    "adsAdvertiserProfileMessageMarketingActivationStatusBootloadedSelector",
    "adsCFGetDefaultPageUIState_HACK",
    "adsCampaignMessageMarketingLiquidityDynamicDefaultsBootloadedSelector",
    "adsIsCreationPackageEnabledSelector",
    "adsPromotablePageListStoreSelector",
    "adsPromotablePagesForAccountSelector",
    "adsTargetingRelaxationRolloutSelectors",
    "gkx",
    "isFalsey",
    "isTruthy",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e = r("requireDeferred"))(
        "AdsMessagesCampaignBudgetPluginSimilarAdvertiserRecommendationCommon",
      ).__setRef("AdsCFMessagesCampaignPlugin"),
      u = e("AdsMessagesCampaignCTXDynamicBudgetQueryUtilCommon").__setRef(
        "AdsCFMessagesCampaignPlugin",
      ),
      c = e("adsCampaignConvertUSDBudgetToCurrency").__setRef(
        "AdsCFMessagesCampaignPlugin",
      ),
      d = e(
        "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
      ).__setRef("AdsCFMessagesCampaignPlugin"),
      m;
    function p() {
      (async function () {
        var e = await Promise.all([d.load(), u.load()]),
          t = e[0],
          n = e[1],
          o = t.shouldEnableCTXBudgetDurationDefaultQEParamsSelector,
          a = n.ctxDynamicBudgetSelector,
          i = n.fetchCTXDynamicBudgetRecommendation,
          l = o(r("AdsEditingCampaignEditorContext")),
          s = l.account,
          c = l.destinationType,
          p = l.isCBOEnabled,
          _ = l.objective,
          f = l.optimizationGoal,
          g = l.pageID,
          h = a(r("AdsEditingCampaignEditorContext")),
          y = h.attribution_spec,
          C = h.bidStrategy,
          b = h.placement,
          v = h.promoted_object,
          S = h.target_spec;
        i(g != null ? g : "", s, p, c, f, _, y, C, b, v, S)
          .then(function (e) {
            m = e;
          })
          .catch(function (e) {});
      })();
    }
    var _ = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "messages",
        pivots: { objective: r("AdsAPIObjectives").MESSAGES },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set([
            o("AdsPageBatchLoadedDataActionFlux").actionType,
            o("AdsPromotablePageListBatchLoadedDataActionFlux").actionType,
            o("AdsValidOptimizationSubEventsLoadedActionFlux").actionType,
            r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
          ]);
        },
        calculateDependencies: function (t, n) {
          var e,
            a,
            i,
            l,
            s,
            u,
            c,
            d,
            m = r("AdsValidOptimizationSubEventsSelector")(),
            p = o("AdsAPICampaignGroupRecordUtils").getBuyingType(n),
            _ = r("AdsAccountStore").getSelectedAccount().getValue(),
            f = o("AdsSmartDefaultPageUtils").getPageIDForPromotedObject(
              t,
              r("adsCFGetDefaultPageUIState_HACK")(
                (e = o("AdsSmartDefaultPageUtils").getSmartDefaultPageID(
                  _,
                  n,
                  o("AdsCFCampaignUtils").isNew(t),
                )) != null
                  ? e
                  : void 0,
              ),
            ),
            g = f,
            h = null,
            y = r("gkx")("15105")
              ? r("adsPromotablePageListStoreSelector")().list.length
              : (a =
                    (i = r(
                      "adsPromotablePagesForAccountSelector",
                    )().getValue()) == null
                      ? void 0
                      : i.size) != null
                ? a
                : 0;
          if (y === 0) {
            var C,
              b =
                o("AdsUEditorCampaignInstagramSelectors")
                  .businessInstagramAccountsWithIABP != null
                  ? (C = o("AdsUEditorCampaignInstagramSelectors")
                      .businessInstagramAccountsWithIABP()
                      .getValue()) == null
                    ? void 0
                    : C.data
                  : null,
              v = b != null && b.length > 0 ? b.at(0) : null;
            ((g = v == null ? void 0 : v.iabp_id),
              (h = v == null ? void 0 : v.id_v2));
          }
          var S = null;
          if (!r("isFalsey")(g)) {
            (r("AdsPageStore").getLoadObject(g),
              r("AdsPageInstagramAccountStore_RELAY").get(g));
            var R = r("AdsPageStore").getLoadObject(g).getValue();
            S = o(
              "CallOptimizationGoalGating",
            ).shouldDefaultForCallOptimization(
              _,
              R,
              n.objective,
              r("AdCampaignDestination").MESSENGER,
              [],
            )
              ? r("AdsAPIOptimizationGoals").MEANINGFUL_CALL_ATTEMPT
              : null;
          }
          var L = +n.daily_budget,
            E = +n.lifetime_budget,
            k = Array.from(
              ((l = n == null ? void 0 : n.special_ad_categories) != null
                ? l
                : []
              ).values(),
            ),
            I = n == null ? void 0 : n.objective,
            T = o(
              "adsTargetingRelaxationRolloutSelectors",
            ).passesEnableAutomationForPharmaAdvertiser(),
            D =
              (s = r(
                "adsAdvertiserProfileMessageMarketingActivationStatusBootloadedSelector",
              )().getValue()) != null
                ? s
                : !1,
            x = D
              ? r(
                  "adsCampaignMessageMarketingLiquidityDynamicDefaultsBootloadedSelector",
                )()
              : null,
            $ = o(
              "AdsPlacementEligibilityInfoUtils",
            ).buildEligibilityInformationFromCampaignSpec(
              t,
              n.buying_type,
              _ == null ? void 0 : _.capabilities,
              n.objective,
              void 0,
              (u = t.promoted_object) == null ? void 0 : u.object_store_url,
              void 0,
              void 0,
              _,
              n.buy_with_integration_partner,
              n.buy_with_prime_type,
              void 0,
              (c = n.special_ad_categories) == null ? void 0 : c.toArray(),
              n.is_opted_into_experiments,
              n.campaign_group_creation_source,
              void 0,
              void 0,
              void 0,
              void 0,
              (d = n.special_ad_category_country) == null
                ? void 0
                : d.toArray(),
            );
          return {
            account: _,
            buyingType: p,
            defaultInstagramProfileID: h,
            defaultPageID: g,
            campaignGroupDailyBudget: L,
            campaignGroupLifetimeBudget: E,
            validOptimizationSubEventsByObjective: m,
            regulatedCategories: k,
            updatedOptimizationGoal: S,
            objective: I,
            enableAutomationForPharmaAdvertiser: T,
            campaignGroup: n,
            eligibilityInfo: $,
            isMessageMarketingActivated: D,
            messageMarketingDynamicDefaults: x,
          };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e = n.account,
            a = n.buyingType,
            i = n.campaignGroup,
            l = n.campaignGroupDailyBudget,
            u = n.campaignGroupLifetimeBudget,
            d = n.defaultPageID,
            _ = n.eligibilityInfo,
            f = n.enableAutomationForPharmaAdvertiser,
            g = n.isMessageMarketingActivated,
            h = n.messageMarketingDynamicDefaults,
            y = n.objective,
            C = n.regulatedCategories,
            b = n.updatedOptimizationGoal,
            v = t;
          (r("isFalsey")(d) ||
            (r("FBLogger")(
              "unified_creation",
              "page_defaulting_in_campaign_plugin",
            ).info("Default page id: %s", d),
            (v = r("AdsCampaignRecordAccessors").promoted_object.page_id.set(
              d,
              v,
            ))),
            r("isTruthy")(b) &&
              (v = r("AdsCampaignRecordAccessors").optimization_goal.set(b, v)),
            (v = o("AdsTargetingSignalReducerUtils").setTargetingSignal({
              campaign: v,
              objective: r("AdsAPIObjectives").MESSAGES,
              regulatedCategories: null,
              optimizationGoal: null,
              shouldSkipTargetingExpansionDefaultOn: !1,
              shouldTurnOffLookalikeRelaxation: !1,
              buyingType: a,
              enableAutomationForPharmaAdvertiser: f,
            })));
          var S = !1,
            R = o(
              "adsIsCreationPackageEnabledSelector",
            ).adsIsCreationPackageEnabledSelector(
              r("AdsEditingCampaignEditorContext"),
            ),
            L = (r("isTruthy")(u) && u > 0) || (r("isTruthy")(l) && l > 0);
          (r("isTruthy")(e) &&
            (S = o(
              "ClickToMessageCTMAdoptionFeatureGating",
            ).eligibleCTXAMSABRZOCombinedBudgetGuidance(
              L,
              v.destination_type,
              v.optimization_goal,
            )),
            p());
          var E = v.destination_type,
            k = null;
          if (
            r("isTruthy")(e) &&
            r("isTruthy")(m) &&
            o(
              "ClickToMessageCTMAdoptionFeatureGating",
            ).isEligibleForCTXDynamicBudgetDefaulting(
              L,
              !1,
              "createFlowBudgetDefaulting",
              v.optimization_goal,
            )
          ) {
            var I = s.getModuleIfRequired(),
              T = c.getModuleIfRequired();
            if (I != null && T != null) {
              var D = I.getBudgetNumberInUSDbyCurrencyMultiplier(Number(m));
              k = T(e.currency, D);
            }
          }
          if (
            S &&
            r("isTruthy")(d) &&
            r("isTruthy")(e) &&
            r("isTruthy")(E) &&
            r("isTruthy")(y)
          ) {
            var x = o(
                "AdsClickToMessageBudgetGuidanceUtils",
              ).getBudgetRecommendationForSABRZOCombinedBudgetAdvertiserCurrency(
                d,
                e,
                E,
                null,
                b != null ? b : v.optimization_goal,
                k,
              ),
              $ =
                r("isTruthy")(x) &&
                x === k &&
                o(
                  "ClickToMessageCTMAdoptionFeatureGating",
                ).isEligibleForCTXDynamicBudgetDefaulting(
                  L,
                  !1,
                  "createFlowBudgetDefaulting",
                  b != null ? b : v.optimization_goal,
                );
            r("isTruthy")(x) &&
              (R
                ? o(
                    "ClickToMessageCTMAdoptionFeatureGating",
                  ).enableCTXAMSABRZOWithWACombinedBudgetGuidanceCreationPackagesQE(
                    !1,
                  )
                : o(
                    "ClickToMessageCTMAdoptionFeatureGating",
                  ).enableCTXAMSABRZOWithWACombinedBudgetGuidanceQE(
                    !1,
                    "CTXAMSABRZOCombinedBudgetGuidance",
                    "AdsCFMessagesCampaignPlugin",
                  ) || $) &&
              (v = r("AdsCampaignRecordAccessors").daily_budget.set(x, v));
          }
          return (
            (v = o(
              "AdsCFCampaignUtils",
            ).maybeApplyAdvantageAudienceCampaignMutations(v, C, a)),
            (v = o(
              "AdsTargetingAccountControlInfoUtils",
            ).maybeApplyDefaultBusinessConstraints(e, v, C)),
            (v = o(
              "AdsTargetingPGDIndividualSettingUtils",
            ).maybeApplyTargetingAutomationIndividualSetting(e, v, y, C)),
            (v = o("WAMOUnknownAgeUtils").MaybeOptInUserAgeUnknownForCFOnly(
              e == null ? void 0 : e.account_id,
              _,
              v,
            )),
            (v = o("AdsCFCampaignUtils").maybeApplyLVAOptimizedSettings(
              e,
              v,
              y,
              i,
            )),
            (v = o(
              "AdsCFCampaignUtils",
            ).maybeApplyMessageMarketingDefaultSettings(i, v, _, g, h)),
            v
          );
        },
      }),
      f = _;
    l.default = f;
  },
  98,
);
