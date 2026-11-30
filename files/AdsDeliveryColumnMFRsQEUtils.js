__d(
  "AdsDeliveryColumnMFRsQEUtils",
  [
    "AdsApluscStandardEnhancementBundleQEUtils",
    "AdsDFCALALAdoptionQEUtils",
    "AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent",
    "AdsGenAiMvpRecommendationUtils",
    "AdsMidflightCostPerResultUpsellExperimentUtils",
    "AdsRecommendationAdoptSingleMediaAdFormatBundleExperimentUtils",
    "AdsRecommendationAdoptSmsVerificationForLeadQualityExperimentUtils",
    "AdsRecommendationAutobidToManualBidExperimentUtils",
    "AdsRecommendationBidLimitedSensitiveExperimentUtils",
    "AdsRecommendationBidLimitedStarvingExperimentUtils",
    "AdsRecommendationCapiEventCoverageExperimentUtils",
    "AdsRecommendationCtxZeroOutcomeBudgetExperimentUtils",
    "AdsRecommendationManualBiddingBudgetLimitedExperimentUtils",
    "AdsRecommendationPostAdoptionBudgetScalingExperimentUtils",
    "AdsRecommendationProductExtensionsGuidanceMFRExperimentUtils",
    "AdsRecommendationRelatedMediaMFRExperimentUtils",
    "AdsRecommendationValueOptimizationGoalExperimentUtils",
    "AdsRecommendationWebEngagedViewConversionsExperimentUtils",
    "AdsRecommendationZeroOutcomeBudgetExperimentUtils",
    "AdsRecommendationsExperimentUtils",
    "AdsValueRulesGuidanceQEUtils",
    "AdsWebsiteAndCallsUpsellMFRQEUtils",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = [];
      ((!_() || !f(e)) && n.push("cost_per_result"),
        p() || n.push("marketing_messages"),
        o(
          "AdsRecommendationWebEngagedViewConversionsExperimentUtils",
        ).isWebEngagedViewExperimentWithoutExposure() ||
          n.push("web_engaged_view_conversions"));
      var a = t.find(function (e) {
        return (
          e.recommendation_type === "value_optimization_goal" &&
          e.recommendation_stage === "MFR"
        );
      });
      (o(
        "AdsRecommendationValueOptimizationGoalExperimentUtils",
      ).getIsInMidflightValueOptimizationGoalVisibleGroup(
        e,
        null,
        a,
        !0,
        null,
        !0,
      ) || n.push("value_optimization_goal"),
        r("justknobx")._("4107") || n.push("product_set_boosting"));
      var i = t.find(function (e) {
        return e.recommendation_type === "auction_overlap";
      });
      (i != null && n.push("auction_overlap"),
        h() || n.push("auto_cat_selection_enhancement"),
        n.push("autoflow_opt_in"),
        y(e == null ? void 0 : e.account_id) || n.push("gen_ai_mvp"));
      var l = t.find(function (e) {
        return e.recommendation_type === "custom_audience_relaxation";
      });
      (m(e, l) || n.push("custom_audience_relaxation"),
        u(n, t, e),
        I(e) || n.push("adopt_single_media_ad_format_bundle"),
        s(n, t, e),
        D(n, t, e, "bid_limited_starving", v),
        D(n, t, e, "bid_limited_sensitive", S),
        D(n, t, e, "autobid_to_manual_bid", R),
        D(n, t, e, "manual_bidding_budget_limited", L),
        D(
          n,
          t,
          e,
          "value_rules_guidance",
          o("AdsValueRulesGuidanceQEUtils").isInValueRulesGuidanceQEWithoutLog,
        ),
        b() || n.push("shops_ads_saoff"),
        o(
          "AdsRecommendationAdoptSmsVerificationForLeadQualityExperimentUtils",
        ).getIsInAdoptSmsVerificationForLeadQualityMFRVisibleGroup() ||
          n.push("adopt_sms_verification_for_lead_quality"));
      var c = o(
        "AdsApluscStandardEnhancementBundleQEUtils",
      ).getFMOnlyMFRRecommendation(t);
      return (
        c != null &&
          o(
            "AdsApluscStandardEnhancementBundleQEUtils",
          ).getIsInApluscFlexibleMediaCompositeQETestGroup(null, null, !0) !==
            !0 &&
          n.push("aplusc_standard_enhancements_bundle"),
        !o("AdsDFCALALAdoptionQEUtils").dfcaLalGuidanceIBTEnabled() &&
          !o("AdsDFCALALAdoptionQEUtils").dfcaLalGuidancePretestEnabled() &&
          n.push("lead_ads_dfca_lookalike_adoption"),
        o(
          "AdsWebsiteAndCallsUpsellMFRQEUtils",
        ).isWebsiteAndCallsUpsellMFREnabled() ||
          n.push("website_and_calls_upsell"),
        o(
          "AdsRecommendationProductExtensionsGuidanceMFRExperimentUtils",
        ).isProductExtensionsGuidanceMFREnabled() ||
          n.push("product_extensions_guidance"),
        o(
          "AdsRecommendationRelatedMediaMFRExperimentUtils",
        ).isRelatedMediaMFREnabled() ||
          n.push("adopt_related_media_suggestions"),
        n
      );
    }
    function s(e, t, n) {
      T(n) || e.push("post_adoption_budget_scaling");
      var r = t.filter(function (e) {
          return (
            e.recommendation_type === "zero_outcome_budget" &&
            e.recommendation_stage === "MFR"
          );
        }),
        a =
          r.length > 0 &&
          r.every(function (e) {
            var t;
            return o(
              "AdsRecommendationZeroOutcomeBudgetExperimentUtils",
            ).getHasNonZeroResults(
              (t = e.ad_object_ids) != null ? t : [],
              e.ad_object_level,
              n == null ? void 0 : n.account_id,
              e.recommendation_hash_string,
            );
          });
      ((!E(n) || a) && e.push("zero_outcome_budget"),
        k(n) || e.push("ctx_zo_cbo"));
    }
    function u(e, t, n) {
      var r = t.find(function (e) {
        return e.recommendation_type === "capi_event_coverage";
      });
      (c(n, r) || e.push("capi_event_coverage"),
        d() || e.push("capi_crm_funnel"));
    }
    function c(e, t) {
      return t == null
        ? !1
        : o(
            "AdsRecommendationCapiEventCoverageExperimentUtils",
          ).isInMidFlightCapiEventCoverageVisibleGroup(
            e,
            "delivery_column",
            t,
            "event_coverage_mfr_ads_manager_h1_2025_amd",
            !0,
          );
    }
    function d() {
      return !1;
    }
    function m(e, t) {
      return !1;
    }
    function p() {
      return r("qex")._("604") === !0;
    }
    function _() {
      return !1;
    }
    function f(e) {
      return o(
        "AdsMidflightCostPerResultUpsellExperimentUtils",
      ).getIsInMidflightCostPerResultUpselllVisibleGroup(e, null, null, !0);
    }
    function g(e, t, n) {
      var a = r("qex")._("3820");
      return (
        r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
          function () {
            return {
              ad_account_id: e == null ? void 0 : e.account_id,
              experiment: "axe_mfr_2025_h2",
              event: "gen_qe_and_log_exposure",
              qe_group: o(
                "AdsRecommendationsExperimentUtils",
              ).getQEGroupFromCompositeUtilsResult(a),
              exposure_surface: n != null ? n : "null",
              recommendation_type: t.recommendation_type,
              experiment_extra_data: {
                ad_object_ids: JSON.stringify(
                  t == null ? void 0 : t.ad_object_ids,
                ),
              },
            };
          },
        ),
        a === !0
      );
    }
    function h() {
      var e = r("qex")._("3819");
      return e === !0;
    }
    function y(e) {
      return (
        o(
          "AdsGenAiMvpRecommendationUtils",
        ).shouldShowGenAiMvpMFRWithoutQEExposure(e, null) === !0
      );
    }
    function C(e, t, n) {
      return (
        o("AdsGenAiMvpRecommendationUtils").shouldShowGenAiMvpMFRWithQEExposure(
          e == null ? void 0 : e.account_id,
          t.ad_object_ids,
          n,
        ) === !0
      );
    }
    function b() {
      var e = r("gkx")("15727");
      return e;
    }
    function v(e, t) {
      var n;
      return o(
        "AdsRecommendationBidLimitedStarvingExperimentUtils",
      ).getIsInBidLimitedStarvingTestGroup(
        e,
        (n = t == null ? void 0 : t.ad_object_ids) != null ? n : [],
        t == null ? void 0 : t.extra_data,
        "delivery_column",
        "bid_limited_starving_mfr_amd",
        !0,
      );
    }
    function S(e, t) {
      var n;
      return o(
        "AdsRecommendationBidLimitedSensitiveExperimentUtils",
      ).getIsInBidLimitedSensitiveTestGroup(
        e,
        (n = t == null ? void 0 : t.ad_object_ids) != null ? n : [],
        t == null ? void 0 : t.extra_data,
        "delivery_column",
        "bid_limited_sensitive_mfr_amd",
        !0,
      );
    }
    function R(e, t) {
      var n;
      return o(
        "AdsRecommendationAutobidToManualBidExperimentUtils",
      ).getIsInAutobidToManualBidTestGroup(
        e == null ? void 0 : e.account_id,
        (n = t == null ? void 0 : t.ad_object_ids) != null ? n : [],
        t == null ? void 0 : t.extra_data,
        "delivery_column",
        "autobid_to_manual_bid_mfr_amd",
        !0,
      );
    }
    function L(e, t) {
      var n;
      return o(
        "AdsRecommendationManualBiddingBudgetLimitedExperimentUtils",
      ).getIsInManualBiddingBudgetLimitedTestGroup(
        e,
        (n = t == null ? void 0 : t.ad_object_ids) != null ? n : [],
        t == null ? void 0 : t.extra_data,
        "delivery_column",
        "manual_bidding_budget_limited_mfr_amd",
        !0,
      );
    }
    function E(e) {
      return o(
        "AdsRecommendationZeroOutcomeBudgetExperimentUtils",
      ).getIsInMidflightZeroOutcomeBudgetVisibleGroup(
        e,
        "delivery_column",
        [],
        !0,
      );
    }
    function k(e) {
      return o(
        "AdsRecommendationCtxZeroOutcomeBudgetExperimentUtils",
      ).getIsInMidflightCtxZeroOutcomeBudgetVisibleGroup(
        e,
        "delivery_column",
        [],
        !0,
      );
    }
    function I(e) {
      return o(
        "AdsRecommendationAdoptSingleMediaAdFormatBundleExperimentUtils",
      ).getIsInMidflightAdoptSingleMediaAdFormatBundleVisibleGroup(
        e,
        "delivery_column",
        !0,
      );
    }
    function T(e) {
      return o(
        "AdsRecommendationPostAdoptionBudgetScalingExperimentUtils",
      ).getIsInMidflightPostAdoptionBudgetScalingVisibleGroup(
        e,
        "delivery_column",
        [],
        !0,
      );
    }
    function D(e, t, n, r, o) {
      var a = t.find(function (e) {
        return e.recommendation_type === r;
      });
      a != null && !o(n, a) && e.push(r);
    }
    ((l.getExperimentalExcludedRecommendations = e),
      (l.isInAXEMFRAmTableExperimentWithLog = g),
      (l.isInGenAiMvpTableExperimentWithLog = C));
  },
  98,
);
