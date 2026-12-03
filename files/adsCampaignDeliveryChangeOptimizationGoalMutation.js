__d(
  "adsCampaignDeliveryChangeOptimizationGoalMutation",
  [
    "AdCampaignDestination",
    "AdsAPIBidConstraintSource",
    "AdsAPIBidConstraints",
    "AdsAPIBidStrategies",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAppCustomConversionIdentityUtils",
    "AdsAppUtils",
    "AdsBuyingTypes",
    "AdsCampaignGroupUtils",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsCampaignOptimizationPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsCboAppIaaRoasDraftUtils",
    "AdsConversionWindowUtils",
    "AdsCostStrategyUtils",
    "AdsDeliveryContainerUtils",
    "AdsFrequencyControlGKUtils",
    "AdsModeBasedBiddingUtils",
    "AdsMutators",
    "AdsOptimizationUtils",
    "AdsRecommendationIaaExperimentUtils",
    "AdsRecommendationIapExperimentUtils",
    "AdsThruPlayDurationUtils",
    "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
    "AdsValueOptimizationUtils",
    "CampaignDefaultBudgetConfig",
    "LeadAdsQualityVolumeGoalUtils",
    "LeadNurturingFeatureGating",
    "adsBillingEventGetDefaultDEPRECATED",
    "adsCampaignConvertUSDBudgetToCurrency",
    "adsCampaignGetBudgetMode",
    "adsCampaignGetISODateTimeString",
    "adsTargetFrequencyInAuctionMutationUtils",
    "gkx",
    "immutable",
    "isConsiderationPlacementLocked",
    "isTargetFrequency",
    "shouldPreserveMinROASSettingsOnOptimizationGoalChange",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Date(2019, 6, 31),
      s = {
        audience_network_positions: [],
        facebook_positions: [],
        instagram_positions: [],
        messenger_positions: [],
        oculus_positions: [],
        threads_positions: [],
        whatsapp_positions: [],
      },
      u = function (t, n, a, i) {
        var e =
          t.bid_amount != null
            ? r("AdsCampaignRecordAccessors").bid_amount.set(null, t)
            : t;
        if (
          e.bid_constraint_source ===
            r("AdsAPIBidConstraintSource").INHERITED ||
          (e.bid_strategy !==
            r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP &&
            e.bid_strategy !== r("AdsAPIBidStrategies").TARGET_COST &&
            e.bid_strategy !== r("AdsAPIBidStrategies").COST_CAP)
        )
          return e;
        var l = r("AdsCampaignOptimizationPluginResolver")
            .resolve({
              objective: n,
              promotedObjectType: a,
              destinationType: o(
                "AdsAPICampaignRecordUtils",
              ).getDestinationType(e),
            })
            .getDefaultBidAmount(
              e.optimization_goal,
              e.billing_event,
              e,
              i.currency,
              i.business_country_code,
            ),
          s = o("AdsOptimizationUtils").changeUSDCentToLocalCurrency(
            l,
            i.account_currency_ratio_to_usd,
            i.currency,
          );
        return r("AdsCampaignRecordAccessors").bid_amount.set(s, e);
      },
      c = function (t, n) {
        var e;
        if (t.optimization_goal !== r("AdsAPIOptimizationGoals").QUALITY_LEAD)
          return n;
        var a = (e = n.promoted_object) == null ? void 0 : e.page_id;
        return o("AdsMutators").chain(
          r("AdsCampaignRecordAccessors").promoted_object.delete,
          r("AdsCampaignRecordAccessors").promoted_object.page_id.set(a),
        )(n);
      },
      d = [
        r("AdsAPIOptimizationGoals").LEAD_GENERATION,
        r("AdsAPIOptimizationGoals").QUALITY_LEAD,
      ],
      m = function (t, n, a, i, l) {
        var e, s;
        if (
          !d.includes(t.optimization_goal) ||
          !d.includes(a) ||
          !o("LeadNurturingFeatureGating").shouldShowQualityVolumeDesign(
            i,
            o("AdsAPICampaignRecordUtils").getDestinationType(n),
            l,
            ((e = t.promoted_object) == null
              ? void 0
              : e.lead_ads_quality_volume_setting) != null,
          )
        )
          return n;
        var u = o(
          "LeadAdsQualityVolumeGoalUtils",
        ).getDefaultQVPSettingForOptimizationGoal(a);
        return u ===
          ((s = n.promoted_object) == null
            ? void 0
            : s.lead_ads_quality_volume_setting)
          ? n
          : r(
              "AdsCampaignRecordAccessors",
            ).promoted_object.lead_ads_quality_volume_setting.set(u, n);
      },
      p = function (t) {
        var e = t.bid_constraints;
        if (e == null) return t;
        var n = e.deleteIn([r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR]);
        return r("AdsCampaignRecordAccessors").bid_constraints.set(n, t);
      },
      _ = function (t, n, a) {
        var e,
          i = o("AdsCostStrategyUtils").getBidLegacyFieldsValueByBidStrategy(n),
          l = i.MappedIsAutobid,
          s = i.MappedIsAveragePricePacing;
        return o("AdsMutators").chain(
          (e = r("AdsCampaignRecordAccessors")).bid_strategy.set(n),
          e.pacing_type.set(a),
          e.is_autobid.set(l),
          e.is_average_price_pacing.set(s),
        )(t);
      },
      f = function (t) {
        var e = t;
        return (
          o(
            "AdsCampaignGroupUtils",
          ).CAMPAIGN_GROUP_BUDGET_ROLL_DOWN_FIELD_PATHS.forEach(function (t) {
            var n = t.campaignPath;
            e = e.deleteIn(n);
          }),
          e
        );
      },
      g = function (t, n, a, i, l, s) {
        var e,
          u = t.optimization_goal;
        if (
          (u === r("AdsAPIOptimizationGoals").VIDEO_VIEWS ||
            u === r("AdsAPIOptimizationGoals").THRUPLAY ||
            (u === r("AdsAPIOptimizationGoals").SIX_SECOND_VIDEO_VIEWS &&
              ((e = t.frequency_control_specs) == null
                ? void 0
                : e.some(function (e) {
                    return e.get("type") === "TARGET";
                  })) !== !0)) &&
          !l
        )
          return t;
        var c = r("AdsCampaignOptimizationPluginResolver")
          .resolve({
            objective: n,
            promotedObjectType: a,
            destinationType: o("AdsAPICampaignRecordUtils").getDestinationType(
              t,
            ),
          })
          .getDefaultFrequencyControlSpecs(u, a, i, s);
        return r("AdsCampaignRecordAccessors").frequency_control_specs.set(
          r("immutable").fromJS(c),
          t,
        );
      },
      h = function (t) {
        if (t.pacing_type == null) return t;
        var e = t.pacing_type.includes("day_parting")
          ? ["day_parting"]
          : ["standard"];
        return r("AdsCampaignRecordAccessors").pacing_type.set(
          r("immutable").List(e),
          t,
        );
      };
    function y(e, t, n, a, i, l, s, u, c) {
      var d =
        o("AdsCboAppIaaRoasDraftUtils").iaaRoasDraftMutations == null
          ? void 0
          : o(
              "AdsCboAppIaaRoasDraftUtils",
            ).iaaRoasDraftMutations.setDeliveryValueEvent(e, t, n, l, s, u, c);
      if (d != null) return d;
      if (
        (o("AdsDeliveryContainerUtils").isConversionsRoasOptimization(
          t,
          e.optimization_goal,
          n,
        ) &&
          !i) ||
        (r("AdsAppUtils").isRoasOptimization(t, e.optimization_goal, n) &&
          !a &&
          !(
            (o("AdsRecommendationIapExperimentUtils").shouldShowIapPfrByAccount(
              !0,
            ) &&
              o(
                "AdsRecommendationIapExperimentUtils",
              ).shouldShowNestedRecoveryQeByAccount(!0)) ||
            o("AdsRecommendationIaaExperimentUtils").shouldShowIaaPfrByAccount(
              !0,
            )
          ))
      )
        return r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.custom_event_type.set("PURCHASE", e);
      if (r("AdsAppUtils").isInAppValueOptimization(t, e.optimization_goal, n))
        return r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.custom_event_type.set("AD_IMPRESSION", e);
      if (
        t === r("AdsAPIObjectives").APP_INSTALLS &&
        e.optimization_goal === r("AdsAPIOptimizationGoals").VALUE &&
        l != null &&
        o(
          "AdsValueOptimizationUtils",
        ).shouldDefaultValueOptimizationForAppInstallsObjective(u, t, l, s)
      ) {
        if (
          l.includes("AdImpression") &&
          o("AdsRecommendationIaaExperimentUtils").shouldShowIaaPfrByAccount(!0)
        )
          return r(
            "AdsCampaignRecordAccessors",
          ).promoted_object.custom_event_type.set("AD_IMPRESSION", e);
        if (
          l.includes("Purchase") &&
          o("AdsRecommendationIapExperimentUtils").shouldShowIapPfrByAccount(
            !0,
          ) &&
          o(
            "AdsRecommendationIapExperimentUtils",
          ).shouldShowNestedRecoveryQeByAccount(!0)
        )
          return r(
            "AdsCampaignRecordAccessors",
          ).promoted_object.custom_event_type.set("PURCHASE", e);
      } else {
        if (
          t === r("AdsAPIObjectives").APP_INSTALLS &&
          e.optimization_goal === r("AdsAPIOptimizationGoals").VALUE &&
          l != null &&
          l.includes("Purchase")
        )
          return r(
            "AdsCampaignRecordAccessors",
          ).promoted_object.custom_event_type.set("PURCHASE", e);
        if (
          t === r("AdsAPIObjectives").APP_INSTALLS &&
          e.optimization_goal === r("AdsAPIOptimizationGoals").VALUE &&
          l != null &&
          l.includes("AdImpression")
        )
          return r(
            "AdsCampaignRecordAccessors",
          ).promoted_object.custom_event_type.set("AD_IMPRESSION", e);
      }
      var m = r("AdsCampaignOptimizationPluginResolver").resolve({
        objective: t,
        promotedObjectType: n,
        destinationType: o("AdsAPICampaignRecordUtils").getDestinationType(e),
      });
      return m.getCanHaveCustomEventType()
        ? e
        : o("AdsMutators").chain(
            r("AdsCampaignRecordAccessors").promoted_object.custom_event_type
              .delete,
            r("AdsCampaignRecordAccessors").promoted_object.custom_event_str
              .delete,
          )(e);
    }
    function C(t, n, a, i) {
      if (t.end_time != null || !i) return t;
      var l = o("AdsDeliveryContainerUtils").isEligibleForVVDeprecationChange(
        n,
        t.optimization_goal,
      );
      if (l) {
        var s = a.timezone_offset_hours_utc,
          u = r("adsCampaignGetISODateTimeString")(e, s);
        r("AdsCampaignRecordAccessors").end_time.set(u, t);
      }
      return t;
    }
    function b(e, t) {
      var n = t === r("AdsBuyingTypes").AUCTION,
        o = e.rf_prediction_id != null,
        a = n && o;
      return a ? r("AdsCampaignRecordAccessors").rf_prediction_id.delete(e) : e;
    }
    var v = function (t, n, a, i) {
      var e, l, s;
      if (!i) return t;
      var u =
        (e =
          (l = r("AdsCampaignRecordAccessors").adset_schedule.get(t)) == null
            ? void 0
            : l.size) != null
          ? e
          : 0;
      if (u <= 0) return t;
      var c =
        o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).enableCTXAMBusinessHourDaypartingOrganicHours(!1) &&
        o(
          "AdsUEditorCampaignBasicSectionCTXBusinessHourDaypartingUtils",
        ).eligibleForCTXAMBusinessHourDaypartingForL2(
          n,
          !1,
          "lifetime",
          o("AdsAPICampaignRecordUtils").getDestinationType(t),
          (s = t.promoted_object) == null ? void 0 : s.page_id,
          a,
        );
      return c
        ? t
        : o("AdsMutators").chain(
            r("AdsCampaignRecordAccessors").adset_schedule.set(
              r("immutable").List(),
            ),
            r("AdsCampaignRecordAccessors").pacing_type.set(
              r("immutable").List(["standard"]),
            ),
          )(t);
    };
    function S(e, t, n, a, i, l, d, S, R, L, E, k) {
      var I,
        T,
        D,
        x = e,
        $ =
          r("adsCampaignGetBudgetMode")(x.daily_budget, x.lifetime_budget) ==
          null,
        P = a.budget_strategy === "CAMPAIGN_FLEX_BUDGET";
      $ &&
        a.bid_strategy &&
        a.pacing_type &&
        (x = _(x, a.bid_strategy, a.pacing_type));
      var N = t;
      if (
        t ===
        r("AdsAPIOptimizationGoals").MESSAGING_DEEP_CONVERSATION_AND_FOLLOW
      ) {
        N = r("AdsAPIOptimizationGoals").REPLIES;
        var M =
          x.destination_type === r("AdCampaignDestination").INSTAGRAM_DIRECT;
        x = r("AdsCampaignRecordAccessors").is_dc_follow_optimized.set(M, x);
      } else
        t !== r("AdsAPIOptimizationGoals").REPLIES &&
          (x = r("AdsCampaignRecordAccessors").is_dc_follow_optimized.set(
            !1,
            x,
          ));
      var w = r("shouldPreserveMinROASSettingsOnOptimizationGoalChange")(
          x,
          P,
          N,
        ),
        A = o(
          "AdsAppCustomConversionIdentityUtils",
        ).hasAppCustomConversionRecordTarget(e);
      (A &&
        N !== r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS &&
        (x = r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.custom_conversion_id.set(null, x)),
        (x = r("AdsCampaignRecordAccessors").optimization_goal.set(N, x)),
        !$ &&
          !P &&
          !w &&
          ((x = r("AdsCampaignRecordAccessors").is_autobid.set(!0, x)),
          (x = r("AdsCampaignRecordAccessors").is_average_price_pacing.set(
            !1,
            x,
          )),
          (x = r("AdsCampaignRecordAccessors").bid_strategy.set(
            r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP,
            x,
          ))));
      var F = r("adsBillingEventGetDefaultDEPRECATED")(
          a.buying_type,
          a.objective,
          x.optimization_goal,
          i,
          n,
          x.bid_strategy,
        ),
        O = o("AdsThruPlayDurationUtils").getCpvBillingEventForGoal(
          x.optimization_goal,
        ),
        B =
          O != null &&
          o("AdsThruPlayDurationUtils").isCpvBillingEvent(e.billing_event) &&
          r("gkx")("18778")
            ? O
            : F;
      x = r("AdsCampaignRecordAccessors").billing_event.set(B, x);
      var W = a.budget_strategy === "CAMPAIGN_FLEX_BUDGET";
      if (
        (W || (x = u(x, a.objective, i, n)),
        (x = g(
          x,
          a.objective,
          i,
          n,
          l,
          (I = a.frequency_control_specs) == null ? void 0 : I.toJS(),
        )),
        (x = b(x, a.buying_type)),
        x.bid_strategy === r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP &&
          (x = h(x)),
        (x = o("AdsConversionWindowUtils").setDefaultClickConversionWindow(
          x,
          d,
        )),
        (x = o("AdsConversionWindowUtils").setDefaultViewConversionWindow(
          x,
          S,
        )),
        (x = o(
          "AdsConversionWindowUtils",
        ).setDefaultEngagedViewConversionWindow(x, R)),
        (x =
          A && N === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
            ? x
            : y(
                x,
                a.objective,
                i,
                L,
                E,
                k,
                a.bid_strategy,
                n,
                e.optimization_goal,
              )),
        (x = C(x, a.objective, n, l)),
        (x = c(e, x)),
        (x = m(e, x, t, a.objective, l)),
        r("isConsiderationPlacementLocked")(N) &&
          r("AdsCampaignRecordAccessors").placement_soft_opt_out.get(x) !=
            null &&
          (x = r("AdsCampaignRecordAccessors").placement_soft_opt_out.set(
            r("immutable").fromJS(s),
            x,
          )),
        a.objective === "OUTCOME_AWARENESS")
      ) {
        var q;
        x = o("AdsCampaignLiveVideoAdsUtils").maybeSetLiveVideoAdType(
          x,
          a == null || (q = a.promoted_object) == null
            ? void 0
            : q.live_video_destination,
        );
      }
      if (
        (l &&
        x.bid_constraint_source === r("AdsAPIBidConstraintSource").INHERITED
          ? x.bid_constraints != null &&
            (x = r("AdsCampaignRecordAccessors").bid_constraints.set(null, x))
          : w || (x = p(x)),
        (x = v(x, a.objective, N, P)),
        !$ &&
          !P &&
          N === r("AdsAPIOptimizationGoals").REACH &&
          a.objective === r("AdsAPIObjectives").OUTCOME_AWARENESS &&
          o(
            "AdsFrequencyControlGKUtils",
          ).isAccountEligibleForTargetFrequencyAuctionDefaulting())
      ) {
        var U = r("adsCampaignConvertUSDBudgetToCurrency")(
          n.currency,
          r("CampaignDefaultBudgetConfig").default_budget.lifetime,
        );
        ((x = r("AdsCampaignRecordAccessors").daily_budget.set(0, x)),
          (x = r("AdsCampaignRecordAccessors").lifetime_budget.set(U, x)),
          (x = o(
            "adsTargetFrequencyInAuctionMutationUtils",
          ).maybeDefaultScheduleForTargetFrequencyAuction(x, n.timezone_id)));
      }
      var V =
        (T = a.frequency_control_specs) == null || (T = T.toJS()) == null
          ? void 0
          : T.map(function (e) {
              return e.type;
            });
      return (
        r("isTargetFrequency")(V) &&
          (x = o(
            "adsTargetFrequencyInAuctionMutationUtils",
          ).maybeDefaultScheduleForTargetFrequencyAuction(x, n.timezone_id)),
        (x = o("AdsModeBasedBiddingUtils").clearIneligibleCostBiddingMode(
          x,
          (D = x.bid_strategy) != null ? D : a.bid_strategy,
        )),
        $ || P ? f(x) : x
      );
    }
    l.default = S;
  },
  98,
);
