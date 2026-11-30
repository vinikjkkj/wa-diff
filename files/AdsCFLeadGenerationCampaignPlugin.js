__d(
  "AdsCFLeadGenerationCampaignPlugin",
  [
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignRecordAccessors",
    "AdsDataAtom",
    "AdsInterfacesLogger",
    "AdsL1DefaultProductSetState",
    "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataLoadedActionFlux",
    "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataProvider",
    "AdsMessengerPartialAutomatedLoggerEvents",
    "AdsOutcomeCampaignSelectOnAdPromotedObjectTypeDataActionFlux",
    "AdsPageBatchLoadedDataActionFlux",
    "AdsPageStore",
    "AdsPlacementEligibilityInfoUtils",
    "AdsPromotablePageListBatchLoadedDataActionFlux",
    "AdsPromotedObjectTypes",
    "AdsSmartDefaultPageUtils",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingPGDIndividualSettingUtils",
    "AdsUEditorAdgroupLeadGenFormatSwitchActionFlux",
    "AdsUEditorCampaignChangeLeadGenDestinationActionFlux",
    "AdsUEditorCampaignSetPageIdDataActionFlux",
    "AdsValidOptimizationSubEventsLoadedActionFlux",
    "AdsValidOptimizationSubEventsSelector",
    "WAMOStatusAdsManagerUtils",
    "WAMOUnknownAgeUtils",
    "adsCFGetDefaultPageUIState_HACK",
    "adsCFSelectedObjectiveSelector",
    "isAPlusCDefaultingCatalogEnabled",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      var t = o(
          "AdsL1DefaultProductSetState",
        ).getProductSetForAPCAL1Defaulting(),
        n =
          e.destination_type === r("AdCampaignDestination").ON_AD ||
          e.destination_type ===
            r("AdCampaignDestination").LEAD_FORM_MESSENGER ||
          e.conversion_locations === r("AdsPromotedObjectTypes").ON_AD ||
          e.conversion_locations ===
            r("AdsPromotedObjectTypes").LEAD_FORM_MESSENGER;
      return t == null ||
        !n ||
        !o(
          "isAPlusCDefaultingCatalogEnabled",
        ).isAPlusCADefaultingL2CatalogEnabledForLeadGen()
        ? e
        : r("AdsCampaignRecordAccessors").promoted_object.product_set_id.set(
            t,
            e,
          );
    }
    var u = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "lead-generation",
        pivots: { objective: r("AdsAPIObjectives").LEAD_GENERATION },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set(
            [
              o("AdsPageBatchLoadedDataActionFlux").actionType,
              o("AdsPromotablePageListBatchLoadedDataActionFlux").actionType,
              o("AdsUEditorCampaignSetPageIdDataActionFlux").actionType,
              o("AdsValidOptimizationSubEventsLoadedActionFlux").actionType,
              o(
                "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataLoadedActionFlux",
              ).actionType,
              r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
              o("AdsOutcomeCampaignSelectOnAdPromotedObjectTypeDataActionFlux")
                .actionType,
              o("AdsUEditorCampaignChangeLeadGenDestinationActionFlux")
                .actionType,
              o("AdsUEditorAdgroupLeadGenFormatSwitchActionFlux").actionType,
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
            i = r("AdsAccountStore").getSelectedAccount().getValue();
          r("AdsInterfacesLogger").log({
            eventName: o("AdsMessengerPartialAutomatedLoggerEvents")
              .CTM_LEAD_GEN_DEBUG_LG_OBJECTIVE_GET_IN_NEW_CREATE,
          });
          var l = o("AdsSmartDefaultPageUtils").getPageIDForPromotedObject(
              n,
              r("adsCFGetDefaultPageUIState_HACK")(),
            ),
            s = r("adsCFSelectedObjectiveSelector")(),
            u = r("AdsValidOptimizationSubEventsSelector")(),
            c = o("AdsAPICampaignGroupRecordUtils").getBuyingType(a),
            d = Array.from(
              ((t = a == null ? void 0 : a.special_ad_categories) != null
                ? t
                : []
              ).values(),
            ),
            m = function (t) {
              var e, n, r;
              return o(
                "AdsPlacementEligibilityInfoUtils",
              ).buildEligibilityInformationFromCampaignSpec(
                t,
                a.buying_type,
                i == null ? void 0 : i.capabilities,
                a.objective,
                void 0,
                (e = t.promoted_object) == null ? void 0 : e.object_store_url,
                l,
                void 0,
                i,
                a.buy_with_integration_partner,
                a.buy_with_prime_type,
                void 0,
                (n = a.special_ad_categories) == null ? void 0 : n.toArray(),
                a.is_opted_into_experiments,
                a.campaign_group_creation_source,
                void 0,
                void 0,
                void 0,
                void 0,
                (r = a.special_ad_category_country) == null
                  ? void 0
                  : r.toArray(),
              );
            };
          if (r("isFalsey")(l))
            return {
              account: i,
              buyingType: c,
              buildEligibilityInfo: m,
              objective: s,
              validOptimizationSubEventsByObjective: u,
              regulatedCategories: d,
            };
          (e || (e = r("AdsDataAtom"))).waitFor([
            r("AdsPageStore").getDispatchToken(),
            r("AdsMessengerLeadGenInLeadGenObjectiveUpsellDataProvider")
              .toFluxStore()
              .getDispatchToken(),
            r("AdsAccountStore").getDispatchToken(),
          ]);
          var p = r("AdsPageStore").getLoadObject(l).getValue();
          return {
            account: i,
            buyingType: c,
            buildEligibilityInfo: m,
            objective: s,
            page: p,
            validOptimizationSubEventsByObjective: u,
            regulatedCategories: d,
          };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e,
            r = n.account,
            a = n.buildEligibilityInfo,
            i = n.buyingType,
            l = n.objective,
            u = n.page,
            c = n.regulatedCategories,
            d = t;
          return (
            (d = (e = o("AdsCFCampaignUtils")).setPageIDForPromotedObject(
              d,
              u,
            )),
            (d = e.maybeApplyAdvantageAudienceCampaignMutations(d, c, i)),
            (d = o(
              "AdsTargetingAccountControlInfoUtils",
            ).maybeApplyDefaultBusinessConstraints(r, d, c)),
            (d = o(
              "AdsTargetingPGDIndividualSettingUtils",
            ).maybeApplyTargetingAutomationIndividualSetting(r, d, l, c)),
            (d = e.maybeSetCLOEventSource(d)),
            (d = e.maybeSetCLOFollowUpEvent(d)),
            (d = e.maybeApplyDfoDefaultingCampaignMutations(r, d, l)),
            (d = s(d)),
            o(
              "WAMOStatusAdsManagerUtils",
            ).isAdAccountEligibleForLeadGenExpansion() &&
              (d = o("WAMOUnknownAgeUtils").MaybeOptInUserAgeUnknownForCFOnly(
                r == null ? void 0 : r.account_id,
                a(d),
                d,
              )),
            d
          );
        },
      }),
      c = u;
    l.default = c;
  },
  98,
);
