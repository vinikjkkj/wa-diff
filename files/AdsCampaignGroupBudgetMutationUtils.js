__d(
  "AdsCampaignGroupBudgetMutationUtils",
  [
    "AdCampaignDestination",
    "AdsAPIBidConstraints",
    "AdsAPIBidStrategies",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecord",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAccountUtils",
    "AdsBidConstraintsUtils",
    "AdsBudgetUsabilityGKUtils",
    "AdsBuyingTypes",
    "AdsCFCPASBudgetUtils",
    "AdsCampaignBudgetMutationUtils",
    "AdsCampaignBudgetPluginResolver",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupDraftFragmentStore",
    "AdsCampaignGroupRecordAccessors",
    "AdsCampaignGroupWithBudgetLimits.experimental",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsCampaignOptimizationPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsCboAppIaaRoasDraftUtils",
    "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
    "AdsConversionWindowUtils",
    "AdsCostStrategyUtils",
    "AdsDFOBudgetGuidanceUtils",
    "AdsDFOCBOBudgetDefaultingUtils",
    "AdsFrequencyControlEditorConstants",
    "AdsFrequencyControlGKUtils",
    "AdsMutators",
    "AdsOptimizationGoalUtils",
    "AdsOptimizationMutationUtils",
    "AdsOptimizationUtils",
    "AdsPECrepePackages",
    "AdsPromotedObjectTypes",
    "AdsSeasonalityAutomaticDefaultBudgets",
    "AdsUECampaignIncrementalAttributionUtils",
    "AdsUEditorCampaignLiveVideoSectionUtils",
    "AdsUEditorHostIDs",
    "AdsWebToWhatsAppBudgetRecommendationUtils",
    "AdsZeroOutcomeGetBudgetDefaultAllObjectivesEligibleInfo",
    "AdsZeroOutcomeGetBudgetDefaultAllObjectivesEligibleInfoV2",
    "ClickToMessageCTMPerformanceFeatureGating",
    "ClickToMessageCTWAFeatureGating",
    "ClickToMessagingAdsAdoptionLoggingFalcoEvent",
    "CtxAdvertiserQeHbtExposureFalcoEvent",
    "DateTime",
    "DayPartingUtils",
    "LifetimeDefaultDurationUtils",
    "LoadObject",
    "WebApiApplication",
    "adsBillingEventGetDefaultDEPRECATED",
    "adsBillingEventIsBillingEventDisabledByCampaignGroupBudget",
    "adsCampaignGetDefaultEndDate",
    "adsCampaignGetISODateTimeString",
    "adsCampaignGroupBudgetGetDefaultCampaignGroupBudgetFromCampaignsBudgets",
    "adsCampaignGroupBudgetGetDefaultOptimizationGoalParams",
    "adsCampaignGroupBudgetGetPacingTypeForBidType",
    "adsCampaignGroupBudgetResolveOptimizationPlugin",
    "first",
    "gkx",
    "immutable",
    "isFalsey",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "daily";
    function s(e, t, n) {
      var a = e.objective,
        i = t.optimization_goal,
        l = t.billing_event,
        s = e.is_autobid,
        u = e.is_average_price_pacing,
        c = e.bid_strategy,
        d = r("adsBillingEventIsBillingEventDisabledByCampaignGroupBudget")(
          a,
          l,
          c,
        ),
        m = o("AdsAPICampaignRecordUtils").getPromotedObjectType(a, t);
      if (d) {
        var p = r("adsBillingEventGetDefaultDEPRECATED")(
          r("AdsBuyingTypes").AUCTION,
          a,
          i,
          m,
          n,
          c,
          !0,
          s,
          u,
        );
        return p != null
          ? r("AdsCampaignRecordAccessors").billing_event.set(p, t)
          : r("AdsCampaignRecordAccessors").billing_event.delete(t);
      }
      return t;
    }
    function u(e, t, n, a) {
      if (
        (n === void 0 && (n = null),
        e.objective === r("AdsAPIObjectives").LINK_CLICKS)
      )
        return r("AdsCampaignRecordAccessors").optimization_goal.set(
          r("AdsAPIOptimizationGoals").ADVERTISER_SILOED_VALUE,
          t,
        );
      var i = r("AdsCampaignRecordAccessors").destination_type.set(null, t);
      i = r("AdsCampaignRecordAccessors").optimization_goal.set(
        r("AdsAPIOptimizationGoals").VALUE,
        i,
      );
      var l = e.objective,
        s = o("AdsAPICampaignRecordUtils").getPromotedObjectType(l, i);
      if (
        l === r("AdsAPIObjectives").APP_INSTALLS &&
        s === r("AdsPromotedObjectTypes").MOBILE_APP
      ) {
        var u,
          c =
            o("AdsCboAppIaaRoasDraftUtils").iaaRoasDraftMutations == null
              ? void 0
              : o(
                  "AdsCboAppIaaRoasDraftUtils",
                ).iaaRoasDraftMutations.setValueEvent(
                  i,
                  t.optimization_goal,
                  (u = t.promoted_object) == null
                    ? void 0
                    : u.custom_event_type,
                  n,
                  e.bid_strategy,
                  a,
                );
        return r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.custom_event_str.delete(
          c != null
            ? c
            : r(
                "AdsCampaignRecordAccessors",
              ).promoted_object.custom_event_type.delete(i),
        );
      }
      return i;
    }
    function c(e, t, n) {
      var a,
        i = r("adsCampaignGroupBudgetResolveOptimizationPlugin")(t, n),
        l = i.getDefaultFrequencyControlSpecs(
          n.optimization_goal,
          o("AdsAPICampaignRecordUtils").getPromotedObjectType(t.objective, n),
          e,
          (a = t.frequency_control_specs) == null ? void 0 : a.toJS(),
        );
      if (!l)
        return r("AdsCampaignRecordAccessors").frequency_control_specs.delete(
          n,
        );
      var s = n.frequency_control_specs;
      return s
        ? n
        : r("AdsCampaignRecordAccessors").frequency_control_specs.set(
            r("immutable").List(l),
            n,
          );
    }
    function d(e) {
      if (
        !o(
          "AdsFrequencyControlGKUtils",
        ).isAccountEligibleForTargetFrequencyAuctionCBOWriteExperience()
      )
        return e;
      var t = r("AdsCampaignGroupRecordAccessors").frequency_control_specs.get(
          e,
        ),
        n = r("first")(t != null ? t : []);
      return n != null && n.get("type") === "TARGET"
        ? r("AdsCampaignGroupRecordAccessors").frequency_control_specs.set(
            r("immutable").fromJS(
              o("AdsFrequencyControlEditorConstants")
                .DEFAULT_FREQUENCY_CONTROL_SPECS,
            ),
            e,
          )
        : e;
    }
    function m(e, t, n) {
      var r = t.objective,
        a = o("AdsAPICampaignRecordUtils").getPromotedObjectType(r, n),
        i = o("AdsOptimizationMutationUtils").getDefaultAttributionSpec(
          e,
          r,
          a,
          n.optimization_goal,
          t.bid_strategy,
        );
      return n.merge(i);
    }
    function p(e, t, n) {
      var a = t.objective,
        i = o("AdsAPICampaignRecordUtils").getPromotedObjectType(a, n),
        l = n.optimization_goal,
        s = !!t.is_autobid,
        u = !!t.is_average_price_pacing,
        c = t.bid_strategy,
        d = r("AdsCampaignOptimizationPluginResolver").resolve({
          objective: a,
          promotedObjectType: i,
        }),
        m =
          r("isFalsey")(n == null ? void 0 : n.daily_budget) &&
          r("isFalsey")(n == null ? void 0 : n.lifetime_budget),
        p = o(
          "ClickToMessageCTMPerformanceFeatureGating",
        ).isEligibleForCostCapPurchaseOptimization(
          !0,
          n == null ? void 0 : n.destination_type,
          l,
          a,
          m,
          c,
        ),
        _ = o("AdsOptimizationGoalUtils").isValidForBiddingStrategy(
          d,
          a,
          l,
          s,
          u,
          e,
          c,
          p,
        );
      if (!_) {
        var f = r("adsCampaignGroupBudgetGetDefaultOptimizationGoalParams")(
            e,
            t,
            n,
          ),
          g = d.getDefaultOptimizationGoal(f);
        return r("AdsCampaignRecordAccessors").optimization_goal.set(g, n);
      }
      return n;
    }
    function _(e, t) {
      var n = !!e.is_autobid;
      return n
        ? t
        : o("AdsMutators").chain(
            r("AdsCampaignRecordAccessors").value_rule_set_id.delete,
            r("AdsCampaignRecordAccessors").value_adjustment_rule_collection_id
              .delete,
            r("AdsCampaignRecordAccessors").value_rules_entry_point.delete,
            r("AdsCampaignRecordAccessors").value_rules_spec.delete,
          )(t);
    }
    function f(e, t) {
      var n,
        a = !!e.is_autobid,
        i = o(
          "AdsUECampaignIncrementalAttributionUtils",
        ).getAllowedBidStrategiesForIncrementalAttribution(),
        l =
          (e.bid_strategy != null &&
            i.has((n = t.bid_strategy) != null ? n : e.bid_strategy)) ||
          a;
      return l || !r("AdsCampaignDraftFragmentStore").isNew(t.id)
        ? t
        : r(
            "AdsCampaignRecordAccessors",
          ).is_incremental_attribution_enabled.set(!1, t);
    }
    function g(e, t) {
      t === void 0 && (t = []);
      var n = h(t),
        a = o("AdsCostStrategyUtils").getBidLegacyFieldsValueByBidStrategy(n),
        i = a.MappedIsAutobid,
        l = a.MappedIsAveragePricePacing;
      return o("AdsMutators").chain(
        r("AdsCampaignGroupRecordAccessors").bid_strategy.set(n),
        r("AdsCampaignGroupRecordAccessors").is_autobid.set(i),
        r("AdsCampaignGroupRecordAccessors").is_average_price_pacing.set(l),
      )(e);
    }
    function h(e) {
      e === void 0 && (e = []);
      var t = e.every(function (e) {
        return (
          e.bid_strategy !== null ||
          (e.is_autobid !== null && e.is_average_price_pacing !== null)
        );
      });
      if (e.length > 0 && t) {
        var n = e.every(function (e) {
          return (
            e.bid_strategy ===
            r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS
          );
        });
        if (n) return r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS;
        var o = e.every(function (e) {
          return e.bid_strategy === r("AdsAPIBidStrategies").COST_CAP;
        });
        if (o) return r("AdsAPIBidStrategies").COST_CAP;
        var a = e.some(function (e) {
          return (
            e.bid_strategy ===
              r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP ||
            (e.is_autobid === !1 && e.is_average_price_pacing === !1)
          );
        });
        if (a) return r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP;
        var i = e.some(function (e) {
          return (
            e.bid_strategy === r("AdsAPIBidStrategies").TARGET_COST ||
            e.is_average_price_pacing
          );
        });
        if (i) return r("AdsAPIBidStrategies").TARGET_COST;
      }
      return r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP;
    }
    function y(e, t, n, o, a) {
      var i = t * (a / 100);
      return o
        ? n === "daily"
          ? r("AdsCampaignRecordAccessors").daily_min_spend_target.set(
              String(i),
              e,
            )
          : r("AdsCampaignRecordAccessors").lifetime_min_spend_target.set(
              String(i),
              e,
            )
        : n === "daily"
          ? r("AdsCampaignRecordAccessors").daily_spend_cap.set(String(i), e)
          : r("AdsCampaignRecordAccessors").lifetime_spend_cap.set(
              String(i),
              e,
            );
    }
    function C(t, n, a, i, l) {
      a === void 0 && (a = e);
      var s = o("AdsMutators").chain(
        r("AdsCampaignRecordAccessors").daily_min_spend_target.delete,
        r("AdsCampaignRecordAccessors").daily_spend_cap.delete,
        r("AdsCampaignRecordAccessors").lifetime_min_spend_target.delete,
        r("AdsCampaignRecordAccessors").lifetime_spend_cap.delete,
        r("AdsCampaignRecordAccessors").min_budget_spend_percentage.delete,
        r("AdsCampaignRecordAccessors").max_budget_spend_percentage.delete,
      )(n);
      if (a === "daily")
        return o("AdsMutators").chain(
          r("AdsCampaignRecordAccessors").end_time.delete,
          r("AdsCampaignRecordAccessors").adset_schedule.delete,
        )(s);
      var u = r("DateTime").now(t.timezone_id),
        c = t.timezone_offset_hours_utc,
        d = r("adsCampaignGetDefaultEndDate")(
          u.toDate(),
          null,
          i != null
            ? i
            : r("AdsCampaignBudgetPluginResolver").resolve({
                objective: r("AdsAPIObjectives").NONE,
                promotedObjectType: r("AdsPromotedObjectTypes").NONE,
              }),
          l,
          !0,
        );
      return o("AdsMutators").chain(
        r("AdsCampaignRecordAccessors").start_time.set(
          r("adsCampaignGetISODateTimeString")(u.toDate(), c),
        ),
        r("AdsCampaignRecordAccessors").end_time.set(
          r("adsCampaignGetISODateTimeString")(d, c),
        ),
      )(s);
    }
    function b(e, t, n, a, i, l, s, u, c) {
      var d = t === r("AdsUEditorHostIDs").CREATION;
      !d &&
        !r("justknobx")._("2274") &&
        (d =
          r("AdsCampaignGroupDraftFragmentStore").isNew(n) ||
          r("AdsCampaignGroupDraftFragmentStore").hasDraft(n));
      var m = o(
        "AdsZeroOutcomeGetBudgetDefaultAllObjectivesEligibleInfoV2",
      ).AdsZeroOutcomeGetBudgetDefaultAllObjectivesEligibleInfoV2(
        e,
        d,
        a,
        i,
        l,
        c,
        s,
        u,
        n,
      );
      if (m.isZeroOutcomeBudgetDefaultEligible)
        return {
          isV2Enabled: m.isV2Enabled,
          isZeroOutcomeBudgetDefaultEligible: !0,
          zeroOutcomeDefaultDailyBudget: m.zeroOutcomeDefaultDailyBudget,
        };
      var p = o(
        "AdsZeroOutcomeGetBudgetDefaultAllObjectivesEligibleInfo",
      ).AdsZeroOutcomeGetBudgetDefaultAllObjectivesEligibleInfo(
        e,
        d,
        a,
        i,
        l,
        c,
      );
      return {
        isV2Enabled: m.isV2Enabled,
        isZeroOutcomeBudgetDefaultEligible:
          p.isZeroOutcomeBudgetDefaultEligible,
        zeroOutcomeDefaultDailyBudget: p.zeroOutcomeDefaultDailyBudget,
      };
    }
    function v(e, t, n, r, a, i) {
      var l,
        s,
        u,
        c = (l = t.promoted_object) == null ? void 0 : l.live_video_destination;
      if (
        (o("AdsCampaignLiveVideoAdsUtils").getShouldDefaultBudgetInL3(
          e,
          c,
          n,
        ) ||
          o(
            "AdsCampaignLiveVideoAdsUtils",
          ).shouldDefaultLiveVideoConversionLocation(!1)) &&
        r === "lifetime"
      )
        return o("AdsCampaignLiveVideoAdsUtils").getLVADefaultBudget(e);
      if (
        o("AdsCFCPASBudgetUtils").getShouldDefaultCPASBudgetInL3(
          e,
          t.collaborative_ads_partner_info,
          c,
        )
      )
        return o("AdsCFCPASBudgetUtils").getCPASDefaultBudgetForL3(e);
      if (i) return null;
      var d = b(
        t.objective,
        a,
        t.id,
        r === "daily",
        e == null ? void 0 : e.currency,
        e,
        (s = n[0]) == null ? void 0 : s.optimization_goal,
        (u = n[0]) == null ? void 0 : u.destination_type,
        !0,
      );
      return d.isV2Enabled &&
        d.isZeroOutcomeBudgetDefaultEligible &&
        r === "daily"
        ? d.zeroOutcomeDefaultDailyBudget
        : null;
    }
    function S(e, t, n, a) {
      var i = a
          ? 1
          : t === "daily"
            ? r("AdsCampaignGroupWithBudgetLimits.experimental")
                .dailyBudgetMultiplier
            : r("AdsCampaignGroupWithBudgetLimits.experimental")
                .lifetimeBudgetMultiplier,
        l = n * i;
      return (
        t === "daily" &&
          o(
            "AdsSeasonalityAutomaticDefaultBudgets",
          ).recordAutomaticDefaultDailyBudget(e, !0, l),
        l
      );
    }
    function R(t, n, a, i, l, s) {
      var u, c, d, m;
      (a === void 0 && (a = e),
        i === void 0 && (i = []),
        l === void 0 && (l = r("AdsUEditorHostIDs").CREATION),
        s === void 0 && (s = 0));
      var p = n.objective,
        _ = t == null ? void 0 : t.currency,
        f = (u = n.promoted_object) == null ? void 0 : u.live_video_destination,
        g =
          n.source_campaign_id != null ||
          i.some(function (e) {
            return (e == null ? void 0 : e.source_adset_id) != null;
          });
      if (i.length > 0 && l !== r("AdsUEditorHostIDs").CREATION) {
        var h = v(t, n, i, a, l, g);
        if (h != null) return E(n, a, h, s);
        var y = r(
          "adsCampaignGroupBudgetGetDefaultCampaignGroupBudgetFromCampaignsBudgets",
        )(i, p, a, n.id);
        return E(n, a, y, s);
      }
      var C =
          r("AdsCampaignGroupWithBudgetLimits.experimental")
            .defaultPromotedObjectForObjective[p] ||
          r("AdsPromotedObjectTypes").NONE,
        R = o("AdsCampaignBudgetMutationUtils").getDefaultBudgetByBudgetMode(
          a,
          p,
          C,
          _,
          null,
          t,
          l === r("AdsUEditorHostIDs").CREATION,
          !0,
        ),
        k = o(
          "ClickToMessageCTWAFeatureGating",
        ).isEligibleForCTXOptimizationGoal(
          p,
          (c = i[0]) == null ? void 0 : c.optimization_goal,
        ),
        I = o(
          "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
        ).getIsCTXDestinationInEngagementObjective(i, p),
        T = !1,
        D = (d = i[0]) == null ? void 0 : d.optimization_goal,
        x = (m = i[0]) == null ? void 0 : m.destination_type,
        $ = {
          isV2Enabled: !1,
          isZeroOutcomeBudgetDefaultEligible: !1,
          zeroOutcomeDefaultDailyBudget: 0,
        };
      g || ($ = b(p, l, n.id, a === "daily", _, t, D, x, !0));
      var P = o(
        "AdsWebToWhatsAppBudgetRecommendationUtils",
      ).isEligibleCampaignForWTWASABRZO(null, D);
      if (I || k) {
        var N,
          M = o(
            "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
          ).setCTXDefaultBudgetAtCBOEditing(
            t,
            null,
            p,
            a,
            n.start_time,
            n.stop_time,
            D,
          ),
          w =
            (N = M == null ? void 0 : M.ctxZORecommendation) != null ? N : null;
        w != null && w !== 0 && (R = w);
      } else if (P) {
        var A = o(
          "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
        ).setWTWADefaultBudgetAtCBOEditing(
          t,
          null,
          null,
          D,
          a,
          n.start_time,
          n.stop_time,
        );
        A != null &&
          A !== 0 &&
          o(
            "AdsWebToWhatsAppBudgetRecommendationUtils",
          ).isWTWABudgetRecommendationBiggerThanDefaultBudget(A, a) &&
          ((R = A), (T = !0));
      } else
        $.isZeroOutcomeBudgetDefaultEligible &&
          $.zeroOutcomeDefaultDailyBudget !== 0 &&
          (R = $.zeroOutcomeDefaultDailyBudget);
      var O = o("AdsCFCPASBudgetUtils").getShouldDefaultCPASBudgetInL3(
        t,
        n.collaborative_ads_partner_info,
        f,
      );
      O && (R = o("AdsCFCPASBudgetUtils").getCPASDefaultBudgetForL3(t));
      var B =
        o("AdsCampaignLiveVideoAdsUtils").getShouldDefaultBudgetInL3(t, f, i) ||
        o(
          "AdsCampaignLiveVideoAdsUtils",
        ).shouldDefaultLiveVideoConversionLocation(!1);
      B && (R = o("AdsCampaignLiveVideoAdsUtils").getLVADefaultBudget(t));
      var W = o("LifetimeDefaultDurationUtils").shouldUseSevenDayLifetimeBudget(
        p,
        a,
      );
      if (W) {
        var q = o(
          "AdsCampaignBudgetMutationUtils",
        ).getDefaultBudgetByBudgetMode(
          "daily",
          p,
          C,
          _,
          null,
          t,
          l === r("AdsUEditorHostIDs").CREATION,
          !0,
        );
        if (I || k) {
          var U,
            V = o(
              "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
            ).setCTXDefaultBudgetAtCBOEditing(
              t,
              null,
              p,
              "daily",
              n.start_time,
              n.stop_time,
              D,
            ),
            H =
              (U = V == null ? void 0 : V.ctxZORecommendation) != null
                ? U
                : null;
          H != null && H > 0 && (q = H);
        } else if (P) {
          var G = o(
            "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
          ).setWTWADefaultBudgetAtCBOEditing(
            t,
            null,
            null,
            D,
            "daily",
            n.start_time,
            n.stop_time,
          );
          G != null && G > 0 && (q = G);
        } else
          $.isZeroOutcomeBudgetDefaultEligible &&
            $.zeroOutcomeDefaultDailyBudget > 0 &&
            (q = $.zeroOutcomeDefaultDailyBudget);
        ((q = L(t, x, D, "daily", n.start_time, n.stop_time, q)), (R = q * 7));
      }
      (!O && !B && !W && (R = L(t, x, D, a, n.start_time, n.stop_time, R)),
        (R = S(
          p,
          a,
          R,
          $.isZeroOutcomeBudgetDefaultEligible ||
            T ||
            B ||
            o("AdsCFCPASBudgetUtils").getShouldDefaultCPASBudgetInL3(
              t,
              n.collaborative_ads_partner_info,
            ) ||
            W,
        )));
      var z = a === "daily" ? F(n, !1) : n;
      return E(z, a, R, s);
    }
    function L(e, t, n, r, a, i, l) {
      if (!o("AdsDFOBudgetGuidanceUtils").isEligibleCampaignForDFOSABRZO(t, n))
        return l;
      var s = o(
        "AdsDFOCBOBudgetDefaultingUtils",
      ).getDFODefaultBudgetAtCBOEditing(e, null, t, n, r, a, i);
      if (s == null)
        return (
          o("AdsDFOBudgetGuidanceUtils").logDFOSabrZoCBOExposureDebug(
            "budget_mode_reset",
            t,
            n,
            null,
            l,
            null,
            null,
          ),
          l
        );
      var u = o("AdsDFOBudgetGuidanceUtils").enableDFOSabrZoCBOQE(t, n, !0);
      return (
        o("AdsDFOBudgetGuidanceUtils").logDFOSabrZoCBOExposureDebug(
          "budget_mode_reset",
          t,
          n,
          s,
          l,
          u,
          null,
        ),
        s > l && u ? s : l
      );
    }
    function E(e, t, n, a) {
      var i = n;
      if (a != null && a > n) {
        var l = r("gkx")("22329"),
          s = r("gkx")("11835");
        (s ||
          r("CtxAdvertiserQeHbtExposureFalcoEvent").log(function () {
            return {
              condition: l ? "test" : "control",
              feature_name: "consistent_budget_defaulting",
              hbt_name: "ctx_budget_hbt_wave_1_2026",
              unit_id: e.account_id,
              unit_type: "ad_account_id",
            };
          }),
          l && (i = a));
      }
      var u = String(
        o("AdsCampaignBudgetMutationUtils").safeRoundForGraphQL(i),
      );
      return (
        t === "daily"
          ? o("AdsMutators").chain(
              r("AdsCampaignGroupRecordAccessors").daily_budget.set(u),
              r("AdsCampaignGroupRecordAccessors").lifetime_budget.delete,
              r("AdsCampaignGroupRecordAccessors").budget_strategy.delete,
            )
          : o("AdsMutators").chain(
              r("AdsCampaignGroupRecordAccessors").lifetime_budget.set(u),
              r("AdsCampaignGroupRecordAccessors").daily_budget.delete,
              r("AdsCampaignGroupRecordAccessors").spend_cap.delete,
              r("AdsCampaignGroupRecordAccessors").time_suggestion.delete,
              r("AdsCampaignGroupRecordAccessors").budget_strategy.delete,
            )
      )(e);
    }
    function k(e, t) {
      t === void 0 && (t = !1);
      var n = [
        r("AdsCampaignGroupRecordAccessors").daily_budget.delete,
        r("AdsCampaignGroupRecordAccessors").lifetime_budget.delete,
        r("AdsCampaignGroupRecordAccessors").start_time.delete,
        r("AdsCampaignGroupRecordAccessors").stop_time.delete,
        r("AdsCampaignGroupRecordAccessors").time_suggestion.delete,
      ];
      if (t) {
        var a;
        n.push(
          (a = r("AdsCampaignGroupRecordAccessors")).budget_strategy.set(
            "CAMPAIGN_FLEX_BUDGET",
          ),
          a.bid_strategy.set(r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP),
          a.is_autobid.set(!0),
          a.is_average_price_pacing.set(!1),
          a.pacing_type.set(r("immutable").List(["standard"])),
        );
      } else {
        var a;
        n.push(
          (a = r("AdsCampaignGroupRecordAccessors")).bid_strategy.delete,
          a.budget_strategy.delete,
          a.is_autobid.delete,
          a.is_average_price_pacing.delete,
          a.pacing_type.delete,
        );
      }
      return o("AdsMutators").chain.apply(o("AdsMutators"), n)(e);
    }
    function I(e) {
      var t = r("AdsCampaignGroupRecordAccessors").frequency_control_specs.get(
          e,
        ),
        n = r("first")(t != null ? t : []);
      return n != null && n.get("type") === "TARGET"
        ? !0
        : e.objective === r("AdsAPIObjectives").OUTCOME_AWARENESS &&
            o(
              "AdsFrequencyControlGKUtils",
            ).isAccountEligibleForTargetFrequencyAuctionDefaulting();
    }
    function T(t, n, a, i) {
      var l;
      i === void 0 && (i = r("AdsUEditorHostIDs").CREATION);
      var s = e,
        u = (l = n.promoted_object) == null ? void 0 : l.live_video_destination;
      if (a.length !== 0) {
        var c =
          a.length > 0 &&
          a.every(function (e) {
            var t = e.lifetime_budget;
            return t != null && t > 0;
          });
        s = c ? "lifetime" : "daily";
      }
      return (
        (o("AdsCampaignLiveVideoAdsUtils").getShouldDefaultBudgetInL3(
          t,
          u,
          a,
        ) ||
          o(
            "AdsCampaignLiveVideoAdsUtils",
          ).shouldDefaultLiveVideoConversionLocation(!1) ||
          I(n)) &&
          (s = "lifetime"),
        o("AdsMutators").chain(
          function (e) {
            return R(t, e, s, a, i);
          },
          function (e) {
            return g(e, a);
          },
          function (e) {
            return V(e, a);
          },
        )(n)
      );
    }
    function D(e, t, n, a) {
      var i,
        l,
        s = o("AdsMutators").chain(
          (l = r("AdsCampaignRecordAccessors")).bid_constraints.delete,
          l.daily_min_spend_target.delete,
          l.daily_spend_cap.delete,
          l.lifetime_min_spend_target.delete,
          l.lifetime_spend_cap.delete,
          l.min_budget_spend_percentage.delete,
          l.max_budget_spend_percentage.delete,
          l.is_average_price_pacing.set(!1),
        )(n),
        u = t.objective,
        c =
          (i = a == null ? void 0 : a.forPromotedObjectType) != null
            ? i
            : o("AdsAPICampaignRecordUtils").getPromotedObjectType(u, n);
      s = $(s, a);
      var d = r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP;
      if (s.attribution_spec != null) {
        var m,
          p,
          _,
          f = o(
            "AdsConversionWindowUtils",
          ).getDefaultConversionWindowMaybeExtended(
            e,
            u,
            (m = s.optimization_goal) != null
              ? m
              : r("AdsAPIOptimizationGoals").NONE,
            c,
            d,
          );
        ((s = o("AdsConversionWindowUtils").setDefaultClickConversionWindow(
          s,
          (p = f.ctConvWindowDays) != null ? p : 1,
        )),
          (s = o("AdsConversionWindowUtils").setDefaultViewConversionWindow(
            s,
            (_ = f.vtConvWindowDays) != null ? _ : 0,
          )));
      }
      return s;
    }
    function x(e, t, n, a) {
      var l,
        s,
        u,
        c,
        d,
        m = function (r) {
          return D(e, t, r, {
            forPromotedObjectType: a == null ? void 0 : a.forPromotedObjectType,
            isBudgetFlexOn: a == null ? void 0 : a.isBudgetFlexOn,
            savedCampaignDailyBudget:
              a == null ? void 0 : a.savedCampaignDailyBudget,
            savedCampaignLifetimeBudget:
              a == null ? void 0 : a.savedCampaignLifetimeBudget,
          });
        },
        p =
          (a == null ? void 0 : a.shouldRetainDayparting) === !0
            ? m(n)
            : o("AdsMutators").chain(
                m,
                r("AdsCampaignRecordAccessors").adset_schedule.delete,
              )(n),
        _ = r("AdsAccountUtils").hasCapability(e, "DIRECT_SALES"),
        f = t.objective,
        g = o("AdsAPICampaignRecordUtils").getDestinationType(p),
        h = p.optimization_goal,
        y =
          (l = a == null ? void 0 : a.forPromotedObjectType) != null
            ? l
            : o("AdsAPICampaignRecordUtils").getPromotedObjectType(f, p),
        C = o("AdsAPICampaignGroupRecordUtils").getPackageConfigID(t),
        v = r("AdsCampaignBudgetPluginResolver").resolve({
          objective: f,
          promotedObjectType: y,
          destinationType: g,
        }),
        S = v.getDefaultBudgetMode(
          (s = o("WebApiApplication").getClientID()) != null ? s : "",
        );
      (C === o("AdsPECrepePackages").CTM_LIVE_BOOSTING_PACKAGE_CONFIG_ID ||
        (a == null ? void 0 : a.shouldDefaultToLifetimeForTargetFrequency) ===
          !0) &&
        (S = "lifetime");
      var R = e.currency,
        L =
          (a == null ? void 0 : a.savedCampaignDailyBudget) != null ||
          (a == null ? void 0 : a.savedCampaignLifetimeBudget) != null,
        E = !L && (t.source_campaign_id != null || n.source_adset_id != null),
        k = E
          ? null
          : b(
              f,
              a == null ? void 0 : a.hostIDType,
              t.id,
              S === "daily",
              R,
              e,
              h,
              g,
              !1,
            ),
        I =
          (u = a == null ? void 0 : a.savedCampaignDailyBudget) != null ? u : 0,
        T =
          (c = a == null ? void 0 : a.savedCampaignLifetimeBudget) != null
            ? c
            : 0,
        x =
          ((d = p.promoted_object) == null ? void 0 : d.object_store_url) || "";
      if ((I > 0 || T > 0) && !E) {
        var $ =
            I > 0 &&
            (k == null ? void 0 : k.isZeroOutcomeBudgetDefaultEligible) === !0
              ? k.zeroOutcomeDefaultDailyBudget
              : 0,
          P =
            $ === 0
              ? o("AdsCampaignBudgetMutationUtils").resetBudgetToDefault(
                  e,
                  f,
                  x,
                  p,
                  r("LoadObject").withValue(t, { creatorModuleID: i.id }),
                  S,
                  {
                    forPromotedObjectType: y,
                    isBudgetFlexOn: a == null ? void 0 : a.isBudgetFlexOn,
                  },
                )
              : null,
          N = P != null ? o("AdsAPICampaignRecordUtils").getBudgetValue(P) : $,
          M = I > 0 ? I : T,
          w =
            M > N &&
            o(
              "AdsBudgetUsabilityGKUtils",
            ).isEligibleForCBOToggleBudgetConsistency();
        if (
          (r("ClickToMessagingAdsAdoptionLoggingFalcoEvent").log(function () {
            var r, o, i, l, s;
            return {
              event: "ctx_budget_consistency_eligibility_check",
              ad_account_id: e.account_id,
              extra_data: {
                source: "budget_consistency_cbo_toggle_gk",
                campaign_id: n.id != null ? String(n.id) : "null",
                objective: (r = t.objective) != null ? r : "null",
                optimization_goal:
                  (o = n.optimization_goal) != null ? o : "null",
                prev_budget: String(M),
                prev_total_budget: String(
                  M * ((i = a == null ? void 0 : a.numAdSets) != null ? i : 1),
                ),
                default_budget: String(N),
                total_control_budget: String(
                  N * ((l = a == null ? void 0 : a.numAdSets) != null ? l : 1),
                ),
                comparison_type: P != null ? "v1" : "sabr",
                budget_exceeds_v1: M > N ? "true" : "false",
                budget_mode: I > 0 ? "daily" : "lifetime",
                num_adsets: String(
                  (s = a == null ? void 0 : a.numAdSets) != null ? s : 1,
                ),
                is_enabled: w ? "true" : "false",
              },
            };
          }),
          w)
        )
          return o("AdsCampaignBudgetMutationUtils").setBudget(
            a == null ? void 0 : a.savedCampaignDailyBudget,
            a == null ? void 0 : a.savedCampaignLifetimeBudget,
            _,
            p,
            r("LoadObject").withValue(t, { creatorModuleID: i.id }),
            { isBudgetFlexOn: a == null ? void 0 : a.isBudgetFlexOn },
          );
        if (P != null) return P;
      }
      return (k == null ? void 0 : k.isZeroOutcomeBudgetDefaultEligible) ===
        !0 && S === "daily"
        ? (o(
            "AdsSeasonalityAutomaticDefaultBudgets",
          ).recordAutomaticDefaultDailyBudget(
            f,
            !1,
            k.zeroOutcomeDefaultDailyBudget,
          ),
          o("AdsCampaignBudgetMutationUtils").setBudget(
            k.zeroOutcomeDefaultDailyBudget,
            0,
            _,
            p,
            r("LoadObject").withValue(t, { creatorModuleID: i.id }),
            { isBudgetFlexOn: a == null ? void 0 : a.isBudgetFlexOn },
          ))
        : o("AdsCampaignBudgetMutationUtils").resetBudgetToDefault(
            e,
            f,
            x,
            p,
            r("LoadObject").withValue(t, { creatorModuleID: i.id }),
            S,
            {
              forPromotedObjectType: y,
              isBudgetFlexOn: a == null ? void 0 : a.isBudgetFlexOn,
            },
          );
    }
    function $(e, t) {
      if ((t == null ? void 0 : t.isBudgetFlexOn) === !0)
        return o(
          "AdsCampaignBudgetMutationUtils",
        ).clearBiddingFieldsFromCampaign(e);
      var n;
      return o("AdsMutators").chain(
        (n = r("AdsCampaignRecordAccessors")).bid_strategy.set(
          r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP,
        ),
        n.pacing_type.set(r("immutable").List(["standard"])),
        n.is_autobid.set(!0),
        n.bid_amount.delete,
      )(e);
    }
    function P(e, t, n) {
      return o(
        "AdsUEditorCampaignLiveVideoSectionUtils",
      ).shouldApplyLVAOptimizedSettingsForCampaign(e, t, n)
        ? r("AdsCampaignBudgetPluginResolver").resolve({
            objective: r("AdsAPIObjectives").CONVERSIONS,
            promotedObjectType: r("AdsPromotedObjectTypes").LIVE_VIDEO,
            destinationType: r("AdCampaignDestination").FACEBOOK_LIVE,
          })
        : null;
    }
    function N(t, n, a) {
      var i,
        l,
        s = C(
          t,
          n,
          (i =
            (l = o("AdsAPICampaignGroupRecordUtils").getBudgetType(a)) != null
              ? l
              : o("AdsAPICampaignRecordUtils").getBudgetMode(n)) != null
            ? i
            : e,
          P(t, n, a),
          a == null ? void 0 : a.objective,
        );
      return (
        (s = o("AdsCampaignBudgetMutationUtils").clearBiddingFieldsFromCampaign(
          s,
        )),
        o("AdsMutators").chain(
          r("AdsCampaignRecordAccessors").is_autobid.delete,
          r("AdsCampaignRecordAccessors").is_average_price_pacing.delete,
          r("AdsCampaignRecordAccessors").pacing_type.delete,
          r("AdsCampaignRecordAccessors").bid_strategy.delete,
          r("AdsCampaignRecordAccessors").full_funnel_exploration_mode.delete,
          r("AdsCampaignRecordAccessors").bid_constraints.delete,
          r("AdsCampaignRecordAccessors").time_suggestion.delete,
        )(s)
      );
    }
    function M(t, n, a) {
      var i,
        l,
        s,
        u,
        c = r("AdsCampaignRecordAccessors").adset_schedule.get(n),
        d =
          c != null &&
          ((i = (l = c.size) != null ? l : c.length) != null ? i : 0) > 0,
        m = C(
          t,
          n,
          (s =
            (u = o("AdsAPICampaignGroupRecordUtils").getBudgetType(a)) != null
              ? u
              : o("AdsAPICampaignRecordUtils").getBudgetMode(n)) != null
            ? s
            : e,
          P(t, n, a),
          a == null ? void 0 : a.objective,
        );
      return (
        (a == null ? void 0 : a.bid_strategy) ===
          r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP &&
          (m = o("AdsMutators").chain(
            r("AdsCampaignRecordAccessors").bid_amount.delete,
          )(m)),
        (m = o("AdsMutators").chain(
          r("AdsCampaignRecordAccessors").daily_budget.delete,
          r("AdsCampaignRecordAccessors").lifetime_budget.delete,
          r("AdsCampaignRecordAccessors").is_autobid.delete,
          r("AdsCampaignRecordAccessors").is_average_price_pacing.delete,
          r("AdsCampaignRecordAccessors").pacing_type.delete,
          r("AdsCampaignRecordAccessors").bid_strategy.delete,
          r("AdsCampaignRecordAccessors").full_funnel_exploration_mode.delete,
          r("AdsCampaignRecordAccessors").bid_constraints.delete,
          r("AdsCampaignRecordAccessors").time_suggestion.delete,
        )(m)),
        d && (m = r("AdsCampaignRecordAccessors").adset_schedule.set(c, m)),
        m
      );
    }
    function w(e, t) {
      var n = A(e, r("adsCampaignGroupBudgetGetPacingTypeForBidType")(t));
      switch (
        ((n = r("AdsCampaignGroupRecordAccessors").bid_strategy.set(t, n)), t)
      ) {
        case r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP:
          return o("AdsMutators").chain(
            r("AdsCampaignGroupRecordAccessors").is_autobid.set(!0),
            r("AdsCampaignGroupRecordAccessors").is_average_price_pacing.set(
              !1,
            ),
          )(n);
        case r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP:
          return o("AdsMutators").chain(
            r("AdsCampaignGroupRecordAccessors").is_autobid.set(!1),
            r("AdsCampaignGroupRecordAccessors").is_average_price_pacing.set(
              !1,
            ),
          )(n);
        case r("AdsAPIBidStrategies").TARGET_COST:
          return o("AdsMutators").chain(
            r("AdsCampaignGroupRecordAccessors").is_autobid.set(!1),
            r("AdsCampaignGroupRecordAccessors").is_average_price_pacing.set(
              !0,
            ),
          )(n);
        case r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS:
          return o("AdsMutators").chain(
            r("AdsCampaignGroupRecordAccessors").is_autobid.set(!1),
            r("AdsCampaignGroupRecordAccessors").is_average_price_pacing.set(
              !1,
            ),
          )(n);
        case r("AdsAPIBidStrategies").COST_CAP:
          return o("AdsMutators").chain(
            r("AdsCampaignGroupRecordAccessors").is_autobid.set(!1),
            r("AdsCampaignGroupRecordAccessors").is_average_price_pacing.set(
              !0,
            ),
          )(n);
        default:
          return n;
      }
    }
    function A(e, t) {
      var n,
        a,
        i = o("DayPartingUtils").setPacingType(
          Array.from((n = e.pacing_type) != null ? n : []),
          t === "no_pacing",
          t === "probabilistic_pacing_v2",
        );
      return e.merge(((a = {}), (a.pacing_type = r("immutable").List(i)), a));
    }
    function F(e, t) {
      var n, a;
      t === void 0 && (t = !1);
      var i = o("DayPartingUtils").setDayParting(
        Array.from((n = e.pacing_type) != null ? n : []),
        t,
      );
      return e.merge(((a = {}), (a.pacing_type = r("immutable").List(i)), a));
    }
    function O(e, t, n) {
      var a = t.objective,
        i = o("AdsAPICampaignRecordUtils").getPromotedObjectType(a, n),
        l = r("AdsCampaignOptimizationPluginResolver")
          .resolve({ objective: a, promotedObjectType: i })
          .getDefaultBidAmount(
            n.optimization_goal,
            n.billing_event,
            n,
            e.currency,
            e.business_country_code,
          ),
        s = o("AdsOptimizationUtils").changeUSDCentToLocalCurrency(
          l,
          e.account_currency_ratio_to_usd,
          e.currency,
        );
      return r("AdsCampaignRecordAccessors").bid_amount.set(s, n);
    }
    function B(e) {
      var t,
        n = o("AdsBidConstraintsUtils").getDefaultROASAverageFloor(),
        a = r("immutable").Map(
          ((t = {}), (t[r("AdsAPIBidConstraints").ROAS_AVERAGE_FLOOR] = n), t),
        );
      return r("AdsCampaignRecordAccessors").bid_constraints.set(a, e);
    }
    function W(e) {
      return o("AdsMutators").chain(
        r("AdsCampaignGroupRecordAccessors").bid_constraints.cpa_average_target
          .delete,
        r(
          "AdsCampaignGroupRecordAccessors",
        ).bid_constraints.roas_average_floor.set(
          o("AdsBidConstraintsUtils").getDefaultROASAverageFloor(),
        ),
      )(e);
    }
    function q(e, t) {
      var n = r("AdsCampaignOptimizationPluginResolver")
        .resolve({ objective: t, promotedObjectType: null })
        .getDefaultBidAmount(null, null);
      return o("AdsOptimizationUtils").changeUSDCentToLocalCurrency(
        n,
        e.account_currency_ratio_to_usd,
        e.currency,
      );
    }
    function U(e, t) {
      return o("AdsMutators").chain(
        r("AdsCampaignGroupRecordAccessors").bid_constraints.roas_average_floor
          .delete,
        r(
          "AdsCampaignGroupRecordAccessors",
        ).bid_constraints.cpa_average_target.set(e),
      )(t);
    }
    function V(e, t) {
      t === void 0 && (t = []);
      var n = A(
          e,
          r("adsCampaignGroupBudgetGetPacingTypeForBidType")(e.bid_strategy),
        ),
        o = H(t);
      return (
        o.forEach(function (e) {
          n = e === "day_parting" ? F(n, !0) : A(n, e);
        }),
        n
      );
    }
    function H(e) {
      e === void 0 && (e = []);
      var t = [];
      if (e.length > 0) {
        var n = e.some(function (e) {
          var t,
            n =
              e instanceof r("AdsAPICampaignRecord")
                ? (t = e.pacing_type) == null
                  ? void 0
                  : t.toJS()
                : e.pacing_type;
          return n != null && n.includes("day_parting");
        });
        n && t.push("day_parting");
        var o = e.every(function (e) {
          var t,
            n =
              e instanceof r("AdsAPICampaignRecord")
                ? (t = e.pacing_type) == null
                  ? void 0
                  : t.toJS()
                : e.pacing_type;
          return n != null && n.includes("no_pacing");
        });
        o ? t.push("no_pacing") : t.push("standard");
      }
      return t;
    }
    function G(e, t, n) {
      var a = o("AdsAPICampaignRecordUtils").getPromotedObjectType(t, n),
        i = r("AdsCampaignOptimizationPluginResolver").resolve({
          objective: t,
          promotedObjectType: a,
        }),
        l = n.optimization_goal,
        s = n.billing_event;
      return i.getCanUseAveragePricePacing(l, s, e);
    }
    function z(e, t, n) {
      var a = G(e, t, n),
        i = n.optimization_goal,
        l =
          r("isFalsey")(n == null ? void 0 : n.daily_budget) &&
          r("isFalsey")(n == null ? void 0 : n.lifetime_budget),
        s = o(
          "ClickToMessageCTMPerformanceFeatureGating",
        ).isEligibleForCostCapPurchaseOptimization(
          !0,
          n == null ? void 0 : n.destination_type,
          i,
          t,
          l,
          r("AdsAPIBidStrategies").COST_CAP,
        );
      return o("AdsCostStrategyUtils").isEligibleForCostCap(a, i, s);
    }
    ((l.maybeResetBillingEvent = s),
      (l.setValueOptimizationForAppInstallCampaign = u),
      (l.maybeResetFrequencyControlSpecs = c),
      (l.maybeResetTargetFrequencyToCap = d),
      (l.resetAttributionSpec = m),
      (l.maybeResetOptimizationGoal = p),
      (l.maybeClearValueAdjustmentRuleCollectionID = _),
      (l.maybeResetStandardAttributionType = f),
      (l.resetBiddingTypeFieldsWhenCampaignGroupBudgetEnabled = g),
      (l.getBidStrategyByCampaigns = h),
      (l.fixCampaignPercentageSpendLimits = y),
      (l.resetCampaignBudgetMode = C),
      (l.resetCampaignGroupBudgetMode = R),
      (l.getDFOCBOBudgetDefaultForTreatment = L),
      (l.resetCampaignGroupWhenCampaignBudgetEnabled = k),
      (l.shouldDefaultBudgetToLifetimeForTargetFrequency = I),
      (l.resetCampaignGroupWhenCampaignGroupBudgetEnabled = T),
      (l.resetBiddingFieldsWhenCampaignBudgetEnabled = D),
      (l.resetCampaignWhenCampaignBudgetEnabled = x),
      (l.updateBiddingFieldsWhenCampaignBudgetEnabled = $),
      (l.resetCampaignWhenBudgetFlexEnabled = N),
      (l.resetCampaignWhenCampaignGroupBudgetEnabled = M),
      (l.setCampaignGroupBidStrategyAndLegacyFlags = w),
      (l.setCampaignGroupPacingType = A),
      (l.setCampaignGroupDayParting = F),
      (l.setDefaultBidAmount = O),
      (l.setDefaultMinRoasBidConstraints = B),
      (l.setDefaultCampaignGroupMinRoasBidConstraints = W),
      (l.getDefaultCampaignGroupCostCapGoal = q),
      (l.setCampaignGroupCostCapBidConstraints = U),
      (l.resetPacingTypeWhenCampaignGroupBudgetEnabled = V),
      (l.getPacingTypeByCampaigns = H),
      (l.getCanUseAveragePricePacing = G),
      (l.getCanUseCostCap = z));
  },
  98,
);
