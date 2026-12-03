__d(
  "AdsUEditorCampaignDeliveryChangeOptimizationGoalReducerPlugin",
  [
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIOptimizationGoals",
    "AdsCampaignRecordAccessors",
    "AdsCboAppIaaRoasDraftUtils",
    "AdsDFOBudgetGuidanceUtils",
    "AdsDataAtom",
    "AdsEditingCampaignEditorContext",
    "AdsEditingCampaignGroupEditorContext",
    "AdsMutators",
    "AdsPersonaFidelityAudienceDefaults",
    "AdsPromotedObjectTypes",
    "AdsTargetFrequencyInAuctionInitializeCampaignPredictionAction",
    "AdsTargetFrequencyInAuctionUtils",
    "AdsUEditorCampaignAdObjectsUtils",
    "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
    "AdsUEditorCampaignDeliveryChangeOptimizationGoalActionFlux",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignGroupResetBudgetAfterOptimizationGoalChangeAction",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignWAMMUnknownAgeOptimizationGoalChangeAction",
    "AdsUEditorHostIDs",
    "AdsUEditorMessagingDestinationUtils",
    "CTXDaypartingOnAMUtils",
    "IsAppAdUtils",
    "WAMOStatusAdsManagerUtils",
    "adsCampaignDeliveryChangeOptimizationGoalMutation",
    "adsUEditorAccountSelector",
    "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
    "adsUEditorCampaignsByCampaignGroupIDSelector",
    "ifRequired",
    "immutable",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(e, t, n, o) {
      var a;
      return e.is_incremental_attribution_enabled !== !0 ||
        e.optimization_goal !==
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS ||
        n !== r("AdsAPIOptimizationGoals").VALUE ||
        !(
          o === r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE ||
          ((a = t.promoted_object) == null ? void 0 : a.variation) ===
            "PRODUCT_SET_AND_IN_STORE" ||
          t.destination_type === r("AdCampaignDestination").WEBSITE_IN_STORE
        )
        ? t
        : r(
            "AdsCampaignRecordAccessors",
          ).is_incremental_attribution_enabled.set(!1, t);
    }
    var d = {
      reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
        {
          objectives: (s = o(
            "AdsUEditorCampaignSelectors",
          )).adObjectsList.mapTransform(
            (u = o("AdsUEditorCampaignGroupAdObjectsUtils")).getObjective,
          ),
          buyingTypes: s.adObjectsList.mapTransform(u.getBuyingType),
          promotedObjectTypes: s.adObjectsList.mapTransform(
            o("AdsUEditorCampaignAdObjectsUtils").getPromotedObjectType,
          ),
          bidStrategyFromCampaignGroup: s.adObjectsList.mapTransform(
            u.getBidStrategy,
          ),
          budgetStrategyFromCampaignGroup: s.adObjectsList.mapTransform(
            u.getBudgetStrategy,
          ),
          pacingTypeFromCampaignGroup: s.adObjectsList.mapTransform(
            u.getPacingType,
          ),
          campaignGroupMap: s.adObjectsList.mapTransform(u.getCampaignGroup),
          frequencyControlSpecsFromCampaignGroup: s.adObjectsList.mapTransform(
            u.getFrequencyControlSpecs,
          ),
          isIos14PlusApp: s.adObjectsList.mapTransform(
            u.getHasCampaignGroupPromotedApp,
          ),
          liveVideoDestinations: s.adObjectsList.mapTransform(
            u.getLiveVideoDestination,
          ),
          account: r("adsUEditorAccountSelector"),
        },
        function (t, n, a) {
          var l = a.account,
            s = a.bidStrategyFromCampaignGroup,
            u = a.budgetStrategyFromCampaignGroup,
            d = a.buyingTypes,
            m = a.campaignGroupMap,
            _ = a.frequencyControlSpecsFromCampaignGroup,
            f = a.isIos14PlusApp,
            g = a.liveVideoDestinations,
            h = a.objectives,
            y = a.pacingTypeFromCampaignGroup,
            C = a.promotedObjectTypes,
            b = [],
            v = new Set(),
            S = o("AdsMutators").mutateEach(t, n.campaignIDs, function (e, t) {
              var a,
                i,
                p = m.get(t),
                S = {
                  bid_strategy: s.get(t),
                  budget_strategy: u.get(t),
                  buying_type: r("nullthrows")(d.get(t)),
                  frequency_control_specs: _.get(t),
                  objective: r("nullthrows")(h.get(t)),
                  pacing_type: y.get(t),
                  is_ios_14_plus_app: f.get(t),
                  promoted_object: { live_video_destination: g.get(t) },
                },
                R = r("adsCampaignDeliveryChangeOptimizationGoalMutation")(
                  e,
                  n.optimizationGoal,
                  l,
                  S,
                  C.get(t),
                  n.isNewCampaign,
                  n.defaultConversionWindowLength,
                  n.defaultViewConversionWindowLength,
                  n.defaultEngagedVideoViewWindowLength,
                  r("IsAppAdUtils").isInAppAdsEligible(
                    r("nullthrows")(h.get(t)),
                    null,
                    n.objectStoreURL,
                    n.optimizationGoal,
                    (a = f.get(t)) != null ? a : !1,
                  ),
                  !0,
                  n.voEligibleAppEvents,
                );
              R = c(e, R, n.optimizationGoal, C.get(t));
              var L = r("AdsCampaignRecordAccessors").daily_budget.get(R);
              if (p != null) {
                var E;
                R = o(
                  "AdsPersonaFidelityAudienceDefaults",
                ).defaultPersonaFidelityAudience(
                  R,
                  (E = p.special_ad_categories) == null ? void 0 : E.toArray(),
                  e.optimization_goal,
                );
              }
              var k = p == null ? void 0 : p.daily_budget,
                I =
                  (L != null && Number(L) > 0) || (k != null && Number(k) > 0);
              if (I) {
                var T = r("AdsCampaignRecordAccessors").adset_schedule.get(R);
                T != null &&
                  T.size > 0 &&
                  ((R = o("AdsMutators").chain(
                    r("AdsCampaignRecordAccessors").adset_schedule.set(
                      r("immutable").List(),
                    ),
                    r("AdsCampaignRecordAccessors").pacing_type.set(
                      r("immutable").List(["standard"]),
                    ),
                  )(R)),
                  o("CTXDaypartingOnAMUtils").isEligibleForCTXDaypartingOnAM(
                    h.get(t),
                    n.optimizationGoal,
                  ) ||
                    o(
                      "CTXDaypartingOnAMUtils",
                    ).turnOffCampaignGroupDayPartingAfterDispatch(
                      p,
                      t,
                      n.hostID,
                    ));
              }
              var D = u.get(t) === "CAMPAIGN_FLEX_BUDGET";
              if (D) {
                var x = r("AdsCampaignRecordAccessors").adset_schedule.get(R);
                if (x != null && x.size > 0) {
                  var $,
                    P =
                      o(
                        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
                      ).enableCTXAMBusinessHourDaypartingOrganicHours(!1) &&
                      o(
                        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
                      ).eligibleForCTXAMBusinessHourDaypartingForL2(
                        r("nullthrows")(h.get(t)),
                        !1,
                        "lifetime",
                        o("AdsAPICampaignRecordUtils").getDestinationType(R),
                        ($ = R.promoted_object) == null ? void 0 : $.page_id,
                        n.optimizationGoal,
                      );
                  P ||
                    ((R = o("AdsMutators").chain(
                      r("AdsCampaignRecordAccessors").adset_schedule.set(
                        r("immutable").List(),
                      ),
                      r("AdsCampaignRecordAccessors").pacing_type.set(
                        r("immutable").List(["standard"]),
                      ),
                    )(R)),
                    o(
                      "CTXDaypartingOnAMUtils",
                    ).turnOffCampaignGroupDayPartingAfterDispatch(
                      p,
                      t,
                      n.hostID,
                    ));
                }
              }
              var N = o(
                  "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
                ).shouldEnableCTXBudgetDurationDefaultQEParamsSelector(
                  r("AdsEditingCampaignEditorContext"),
                ),
                M = N.destinationType,
                w = N.isCBOEnabled,
                A = N.isCreationPackageEnabled,
                F = N.objective,
                O = N.pageID;
              return (
                (R = o(
                  "AdsDFOBudgetGuidanceUtils",
                ).maybeDefaultBudgetForDFOOptGoalChange(
                  l,
                  R,
                  n.optimizationGoal,
                  M,
                  w,
                  A,
                  F,
                  O,
                )),
                e.optimization_goal !== R.optimization_goal &&
                  p != null &&
                  o("AdsAPICampaignGroupRecordUtils").getBudgetType(p) !=
                    null &&
                  o(
                    "AdsUEditorMessagingDestinationUtils",
                  ).isClickToMessageAdDestination(R.destination_type) &&
                  o("AdsDFOBudgetGuidanceUtils").isEligibleCampaignForDFOSABRZO(
                    R.destination_type,
                    R.optimization_goal,
                  ) &&
                  (b.push(t), v.add(p.id)),
                (i =
                  o("AdsCboAppIaaRoasDraftUtils").iaaRoasDraftMutations == null
                    ? void 0
                    : o(
                        "AdsCboAppIaaRoasDraftUtils",
                      ).iaaRoasDraftMutations.clearGoalOnChange(
                        R,
                        e,
                        p,
                        n.objectStoreURL,
                      )) != null
                  ? i
                  : R
              );
            });
          return (
            p(n.hostID, b, v),
            o(
              "AdsTargetFrequencyInAuctionUtils",
            ).shouldEnableTargetFrequencyByDefault(n.optimizationGoal) &&
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  r(
                    "AdsTargetFrequencyInAuctionInitializeCampaignPredictionAction",
                  ).dispatch(
                    { campaignIDs: n.campaignIDs, hostID: n.hostID },
                    {
                      line: "370",
                      module:
                        "AdsUEditorCampaignDeliveryChangeOptimizationGoalReducerPlugin.js",
                      moduleID: i.id,
                    },
                  );
                },
              ),
            o(
              "WAMOStatusAdsManagerUtils",
            ).isAdAccountEligibleForWAMMUnknownAge() &&
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  r(
                    "AdsUEditorCampaignWAMMUnknownAgeOptimizationGoalChangeAction",
                  ).dispatch(
                    {
                      campaignIDs: n.campaignIDs,
                      hostID: n.hostID,
                      optimizationGoal: n.optimizationGoal,
                    },
                    {
                      line: "381",
                      module:
                        "AdsUEditorCampaignDeliveryChangeOptimizationGoalReducerPlugin.js",
                      moduleID: i.id,
                    },
                  );
                },
              ),
            S
          );
        },
        o("AdsUEditorCampaignDeliveryChangeOptimizationGoalActionFlux")
          .actionType,
      ),
    };
    function m(e, t, n, o) {
      var a = r("adsUEditorCampaignsByCampaignGroupIDSelector")(e);
      a.hasValue() &&
        r(
          "AdsUEditorCampaignGroupResetBudgetAfterOptimizationGoalChangeAction",
        ).dispatch(
          {
            campaignGroupIDs: o,
            campaignIDs: n,
            campaignsByCampaignGroupID: a.getValueEnforcing(),
            hostID: t,
          },
          {
            line: "409",
            module:
              "AdsUEditorCampaignDeliveryChangeOptimizationGoalReducerPlugin.js",
            moduleID: i.id,
          },
        );
    }
    function p(t, n, o) {
      if (o.size !== 0) {
        var a = Array.from(o);
        (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
          t === r("AdsUEditorHostIDs").EDITING
            ? m(r("AdsEditingCampaignGroupEditorContext"), t, n, a)
            : t === r("AdsUEditorHostIDs").CREATION &&
              r("ifRequired")("AdsCFCampaignGroupEditorContext", function (e) {
                m(e, t, n, a);
              });
        });
      }
    }
    var _ = d;
    l.default = _;
  },
  98,
);
