__d(
  "AdsUEditorPromotedObjectSetLeadAdsQualityVolumeSettingReducerPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsCampaignRecordAccessors",
    "AdsConversionWindowUtils",
    "AdsMutators",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignAdObjectsUtils",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorPromotedObjectSetLeadAdsQualityVolumeSettingActionFlux",
    "IsAppAdUtils",
    "LeadAdsQualityVolumeGoalUtils",
    "adsCampaignDeliveryChangeOptimizationGoalMutation",
    "adsUEditorAccountSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            objectives: (e = o(
              "AdsUEditorCampaignSelectors",
            )).adObjectsList.mapTransform(
              (s = o("AdsUEditorCampaignGroupAdObjectsUtils")).getObjective,
            ),
            buyingTypes: e.adObjectsList.mapTransform(s.getBuyingType),
            promotedObjectTypes: e.adObjectsList.mapTransform(
              o("AdsUEditorCampaignAdObjectsUtils").getPromotedObjectType,
            ),
            bidStrategyFromCampaignGroup: e.adObjectsList.mapTransform(
              s.getBidStrategy,
            ),
            budgetStrategyFromCampaignGroup: e.adObjectsList.mapTransform(
              s.getBudgetStrategy,
            ),
            pacingTypeFromCampaignGroup: e.adObjectsList.mapTransform(
              s.getPacingType,
            ),
            campaignGroupMap: e.adObjectsList.mapTransform(s.getCampaignGroup),
            frequencyControlSpecsFromCampaignGroup:
              e.adObjectsList.mapTransform(s.getFrequencyControlSpecs),
            isIos14PlusApp: e.adObjectsList.mapTransform(
              s.getHasCampaignGroupPromotedApp,
            ),
            liveVideoDestinations: e.adObjectsList.mapTransform(
              s.getLiveVideoDestination,
            ),
            account: r("adsUEditorAccountSelector"),
          },
          function (e, t, n) {
            var a = n.account,
              i = n.bidStrategyFromCampaignGroup,
              l = n.budgetStrategyFromCampaignGroup,
              s = n.buyingTypes,
              u = n.campaignGroupMap,
              c = n.frequencyControlSpecsFromCampaignGroup,
              d = n.isIos14PlusApp,
              m = n.liveVideoDestinations,
              p = n.objectives,
              _ = n.pacingTypeFromCampaignGroup,
              f = n.promotedObjectTypes,
              g = o(
                "LeadAdsQualityVolumeGoalUtils",
              ).getOptimizationGoalForQualityVolumeSetting(
                t.leadAdsQualityVolumeSetting,
              );
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              function (e, n) {
                var h = e;
                if (
                  t.shouldChangeOptimizationGoal &&
                  e.optimization_goal !== g
                ) {
                  var y,
                    C,
                    b,
                    v,
                    S = p.get(n),
                    R = s.get(n);
                  if (S == null || R == null) return e;
                  var L = f.get(n),
                    E = u.get(n),
                    k = o(
                      "AdsConversionWindowUtils",
                    ).getDefaultConversionWindowMaybeExtended(
                      a,
                      S,
                      g,
                      L != null ? L : r("AdsPromotedObjectTypes").NONE,
                      E != null &&
                        o("AdsAPICampaignGroupRecordUtils").hasBudget_LEGACY(E)
                        ? i.get(n)
                        : e.bid_strategy,
                    );
                  h = r("adsCampaignDeliveryChangeOptimizationGoalMutation")(
                    e,
                    g,
                    a,
                    {
                      bid_strategy: i.get(n),
                      budget_strategy: l.get(n),
                      buying_type: R,
                      frequency_control_specs: c.get(n),
                      objective: S,
                      pacing_type: _.get(n),
                      is_ios_14_plus_app: d.get(n),
                      promoted_object: { live_video_destination: m.get(n) },
                    },
                    L,
                    t.isNewCampaign,
                    (y = k.ctConvWindowDays) != null ? y : null,
                    (C = k.vtConvWindowDays) != null ? C : null,
                    (b = k.evcWindowDays) != null ? b : null,
                    r("IsAppAdUtils").isInAppAdsEligible(
                      S,
                      null,
                      null,
                      g,
                      (v = d.get(n)) != null ? v : !1,
                    ),
                    !0,
                  );
                }
                return r(
                  "AdsCampaignRecordAccessors",
                ).promoted_object.lead_ads_quality_volume_setting.set(
                  t.leadAdsQualityVolumeSetting,
                  h,
                );
              },
            );
          },
          o("AdsUEditorPromotedObjectSetLeadAdsQualityVolumeSettingActionFlux")
            .actionType,
        ),
      },
      c = u;
    l.default = c;
  },
  98,
);
