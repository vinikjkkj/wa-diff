__d(
  "AdsInlineGuidanceComponentUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      switch (e) {
        case "advantage_plus_audience":
          return "ads_inline_tagging_advantage_audience_recommendation_button_d506";
        case "advantage_plus_creative":
          return "ads_inline_tagging_autoflow_creative_guidance_card_button_b2ff";
        case "advantage_plus_placement":
          return "ads_inline_tagging_automatic_placement_card_button_e853";
        case "mixed_formats":
          return "ads_ueditor_preflight_mixed_formats_guidance_card_button_b1b3";
        case "promo_ads_upsell_guidance":
          return "promo-ads-upsell-guidance-card-apply-button";
        case "email_capture_upsell_guidance":
          return "email-capture-upsell-guidance-card-apply-button";
        case "ig_surfaces_manual_placements":
          return "ads_igsurfaces_manual_placements_guidance_card_button_ecf2";
        case "conversion_leads_optimization":
          return "ads_guidance_conversion_leads_optimization_recommendation_button_d119";
        case "product_extensions_guidance":
          return "product_extensions_guidance_card_apply_button";
        default:
          return t + "-preflight-apply-button";
      }
    }
    function l(e, t) {
      switch (e) {
        case "advantage_plus_audience":
          return "ads_inline_tagging_advantage_audience_recommendation_button_d506";
        case "advantage_plus_creative":
          return "ads_inline_tagging_autoflow_creative_guidance_card_button_b2ff";
        case "offsite_conversion":
          return "ads_guidance_conversion_goal_recommendation_button_b4f1";
        case "advantage_plus_placement":
          return "ads_inline_tagging_automatic_placement_card_button_e853";
        case "mixed_formats":
          return "ads_ueditor_preflight_mixed_formats_guidance_card_button_b1b3";
        case "ig_surfaces_manual_placements":
          return "ads_igsurfaces_manual_placements_guidance_card_button_ecf2";
        case "conversion_leads_optimization":
          return "ads_guidance_conversion_leads_optimization_recommendation_button_d119";
        default:
          return t + "-preflight-apply-button";
      }
    }
    function s(e, t) {
      switch (e) {
        case "advantage_plus_audience":
          return "advantage-audience-inline-tagging-guidance";
        case "advantage_plus_placement":
          return "ads-inline-tagging-advantage-placement-guidance-pfr-card";
        case "mixed_formats":
          return "preflight-mixed-formats-guidance-card";
        case "promo_ads_upsell_guidance":
          return "promo-ads-upsell-guidance-card";
        case "email_capture_upsell_guidance":
          return "email-capture-upsell-guidance-card";
        case "ig_surfaces_manual_placements":
          return "ig_surfaces_manual_placements_guidance_card";
        case "product_extensions_guidance":
          return "product_extensions_guidance_card";
        case "site_extensions_guidance":
          return "site_extensions-guidance-card";
        case "upsell_soft_opt_out_to_non_aplus_p":
          return "upsell_soft_opt_out_to_non_aplus_p_guidance_card";
        case "creative_limited":
          return "creative-limited-inline-tagging-guidance";
        case "offsite_conversion":
          return "offsite-conversion-preflight-guidance";
        case "ctm_leads_optimization_upsell":
          return "ctm-leads-optimization-upsell-preflight-guidance";
        case "conversion_leads_optimization":
          return "conversion-leads-optimization-preflight-guidance";
        default:
          return t + "-preflight-guidance";
      }
    }
    function u(e, t) {
      switch (e) {
        case "advantage_plus_audience":
          return "advantage-audience-inline-tagging-guidance";
        default:
          return t + "-preflight-guidance-header";
      }
    }
    function c(e) {
      switch (e) {
        case "ad_lift_recall_optimization_goal":
          return "ad-recall-lift-optimization-goal-preflight-guidance-description";
        default:
          return e + "-preflight-guidance-description";
      }
    }
    function d(e, t) {
      var n;
      switch (e) {
        case "advantage_plus_creative":
          return (n = t == null ? void 0 : t.countOfAutoflowGuidance) != null
            ? n
            : 0;
        case "mixed_formats":
          return 1;
        default:
          return 0;
      }
    }
    function m(e, t) {
      switch (e) {
        case "advantage_plus_audience":
          return t;
        case "advantage_plus_placement":
          return;
        default:
          return null;
      }
    }
    function p(e, t) {
      var n;
      switch (e) {
        case "mixed_formats":
        case "value_optimization_goal":
          return (n = t == null ? void 0 : t.cardVariant) != null ? n : "";
        default:
          return "";
      }
    }
    function _(e) {
      var t;
      return (t =
        e.usesPFRHubEligibility == null ? void 0 : e.usesPFRHubEligibility()) !=
        null
        ? t
        : !1;
    }
    function f(e, t, n) {
      return e && t != null ? t : n;
    }
    ((i.getPrimaryButtonTestId = e),
      (i.getPrimaryButtonLoggingSurface = l),
      (i.getGuidanceCardWrapperTestId = s),
      (i.getGuidanceCardHeaderTestId = u),
      (i.getGuidanceCardDescriptionTestId = c),
      (i.getHeadingTextNumOptimization = d),
      (i.getObjectiveForDescription = m),
      (i.getVariant = p),
      (i.pluginUsesPFRHubEligibility = _),
      (i.selectInlineURCContentQueryKey = f));
  },
  66,
);
