__d(
  "AdsUEditorCampaignDeliveryChangeOptimizationGoalReducerPlugin",
  [
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIOptimizationGoals",
    "AdsCampaignRecordAccessors",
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
                i = {
                  bid_strategy: s.get(t),
                  budget_strategy: u.get(t),
                  buying_type: r("nullthrows")(d.get(t)),
                  frequency_control_specs: _.get(t),
                  objective: r("nullthrows")(h.get(t)),
                  pacing_type: y.get(t),
                  is_ios_14_plus_app: f.get(t),
                  promoted_object: { live_video_destination: g.get(t) },
                },
                p = r("adsCampaignDeliveryChangeOptimizationGoalMutation")(
                  e,
                  n.optimizationGoal,
                  l,
                  i,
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
              p = c(e, p, n.optimizationGoal, C.get(t));
              var S = r("AdsCampaignRecordAccessors").daily_budget.get(p),
                R = m.get(t);
              if (R != null) {
                var L;
                p = o(
                  "AdsPersonaFidelityAudienceDefaults",
                ).defaultPersonaFidelityAudience(
                  p,
                  (L = R.special_ad_categories) == null ? void 0 : L.toArray(),
                  e.optimization_goal,
                );
              }
              var E = R == null ? void 0 : R.daily_budget,
                k =
                  (S != null && Number(S) > 0) || (E != null && Number(E) > 0);
              if (k) {
                var I = r("AdsCampaignRecordAccessors").adset_schedule.get(p);
                I != null &&
                  I.size > 0 &&
                  ((p = o("AdsMutators").chain(
                    r("AdsCampaignRecordAccessors").adset_schedule.set(
                      r("immutable").List(),
                    ),
                    r("AdsCampaignRecordAccessors").pacing_type.set(
                      r("immutable").List(["standard"]),
                    ),
                  )(p)),
                  o("CTXDaypartingOnAMUtils").isEligibleForCTXDaypartingOnAM(
                    h.get(t),
                    n.optimizationGoal,
                  ) ||
                    o(
                      "CTXDaypartingOnAMUtils",
                    ).turnOffCampaignGroupDayPartingAfterDispatch(
                      R,
                      t,
                      n.hostID,
                    ));
              }
              var T = u.get(t) === "CAMPAIGN_FLEX_BUDGET";
              if (T) {
                var D = r("AdsCampaignRecordAccessors").adset_schedule.get(p);
                if (D != null && D.size > 0) {
                  var x,
                    $ =
                      o(
                        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
                      ).enableCTXAMBusinessHourDaypartingOrganicHours(!1) &&
                      o(
                        "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
                      ).eligibleForCTXAMBusinessHourDaypartingForL2(
                        r("nullthrows")(h.get(t)),
                        !1,
                        "lifetime",
                        o("AdsAPICampaignRecordUtils").getDestinationType(p),
                        (x = p.promoted_object) == null ? void 0 : x.page_id,
                        n.optimizationGoal,
                      );
                  $ ||
                    ((p = o("AdsMutators").chain(
                      r("AdsCampaignRecordAccessors").adset_schedule.set(
                        r("immutable").List(),
                      ),
                      r("AdsCampaignRecordAccessors").pacing_type.set(
                        r("immutable").List(["standard"]),
                      ),
                    )(p)),
                    o(
                      "CTXDaypartingOnAMUtils",
                    ).turnOffCampaignGroupDayPartingAfterDispatch(
                      R,
                      t,
                      n.hostID,
                    ));
                }
              }
              var P = o(
                  "adsUEditorCampaignCTXBudgetDurationRecommendationSelectors",
                ).shouldEnableCTXBudgetDurationDefaultQEParamsSelector(
                  r("AdsEditingCampaignEditorContext"),
                ),
                N = P.destinationType,
                M = P.isCBOEnabled,
                w = P.isCreationPackageEnabled,
                A = P.objective,
                F = P.pageID;
              return (
                (p = o(
                  "AdsDFOBudgetGuidanceUtils",
                ).maybeDefaultBudgetForDFOOptGoalChange(
                  l,
                  p,
                  n.optimizationGoal,
                  N,
                  M,
                  w,
                  A,
                  F,
                )),
                e.optimization_goal !== p.optimization_goal &&
                  R != null &&
                  o("AdsAPICampaignGroupRecordUtils").getBudgetType(R) !=
                    null &&
                  o(
                    "AdsUEditorMessagingDestinationUtils",
                  ).isClickToMessageAdDestination(p.destination_type) &&
                  o("AdsDFOBudgetGuidanceUtils").isEligibleCampaignForDFOSABRZO(
                    p.destination_type,
                    p.optimization_goal,
                  ) &&
                  (b.push(t), v.add(R.id)),
                p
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
                      line: "362",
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
                      line: "373",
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
            line: "401",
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
