__d(
  "AdsAIContextualEntryPointAvailabilityUtils",
  [
    "AdsAIEntrypointAvailabilityUtils",
    "AdsAIUtils",
    "AdsDynamicAdObjectsSelectors",
    "MAIBAGP1MFREntrypointExpansionJan2026",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["fragmentation", "scale_good_campaign"]),
      s = new Set(
        [
          "autoflow_opt_in",
          "advantage_plus_audience",
          "automatic_placements",
          "music",
          "reels_pc_recommendation",
          "conversion_leads_optimization",
          "fragmentation",
          "performant_creative_reels_opt_in",
          "value_optimization_goal",
          "capi_performance_match_key_v2",
        ].concat(
          r("justknobx")._("4121")
            ? ["scale_good_campaign", "budget_limited"]
            : [],
          [
            "shops_ads_saoff",
            "capi_crm_setup",
            "multi_text",
            "landing_page_view_optimization_goal",
            "pixelless_lpv_optimization_goal",
            "uncrop_image",
            "mixed_formats",
            "unified_inbox",
          ],
        ),
      ),
      u = new Set([
        "product_set_boosting",
        "creative_fatigue",
        "offsite_conversion",
        "creative_limited",
        "atleast_6_placements",
        "advanced_campaign_budget",
        "ig_surfaces_manual_placements",
        "ctx_sabr_cbo",
      ]),
      c = new Set([
        "signals_growth_capi_v2",
        "capi_event_coverage",
        "pixel_upsell",
      ]),
      d = new Set(["budget_limited", "music", "value_optimization_goal"]);
    function m(e) {
      return e == null ? !1 : d.has(e);
    }
    var p = new Set(["capi_event_coverage", "pixel_upsell"]),
      _ = new Set([
        "active",
        "ad_partial_active",
        "ad_set_holdout_learning_exit",
        "holdout_learning_exit",
        "partial_active",
        "has_ad_creative_fatigue",
        "creative_fatigue",
      ]),
      f = new Set([
        "ad_set_learning_exit_unsuccessfully",
        "auction_overlap_limited_learning_fail",
        "bid_limited_learning_fail",
        "budget_limited_learning_fail",
        "audience_learning_limited",
        "cost_limited_learning_fail",
        "learning_exit_unsuccessfully",
        "ad_set_in_learning_phase",
        "in_learning_phase",
        "omni_campaign_learning_limited",
      ]);
    function g(e, t) {
      return t === "conversion_leads_optimization" ||
        t === "value_optimization_goal"
        ? _.has(e)
        : _.has(e) || f.has(e);
    }
    function h(t, n, r, a, i) {
      if (e.has(n)) return !1;
      var l = y(n, a, r),
        c = s.has(n) || u.has(n),
        d =
          t === "actions_column" ||
          t === "os_score_hovercard" ||
          t === "account_overview" ||
          t === "delivery_column" ||
          t === "guidance_hub_v3" ||
          (t === "actions_panel" &&
            o(
              "AdsAIEntrypointAvailabilityUtils",
            ).getIsGoldenPathJanMVPEntrypointAvailable()),
        m = o(
          "AdsAIEntrypointAvailabilityUtils",
        ).getIsGoldenPathEntrypointAvailable(i),
        p = c && d && l && m;
      return p
        ? u.has(n)
          ? L()
            ? !0
            : E(n)
          : !0
        : C(i, "account_overview", n);
    }
    function y(e, t, n) {
      var r, a;
      if (t == null) return !0;
      var i = o("AdsDynamicAdObjectsSelectors").getAdsDynamicCampaignSelector(
          "delivery_status",
        ),
        l = o("AdsDynamicAdObjectsSelectors").getAdsDynamicAdgroupSelector(
          "delivery_status",
        );
      switch (t) {
        case "CAMPAIGN":
          return (r =
            n == null
              ? void 0
              : n.some(function (t) {
                  var n = i(t),
                    r = n.getValue();
                  return (
                    (r == null ? void 0 : r.substatuses[0]) &&
                    g(r == null ? void 0 : r.substatuses[0], e)
                  );
                })) != null
            ? r
            : !0;
        case "ADGROUP":
          return (a =
            n == null
              ? void 0
              : n.some(function (t) {
                  var n = l(t),
                    r = n.getValue();
                  return (
                    (r == null ? void 0 : r.substatuses[0]) &&
                    g(r == null ? void 0 : r.substatuses[0], e)
                  );
                })) != null
            ? a
            : !0;
        default:
          return !0;
      }
    }
    function C(e, t, n) {
      return n == null || t == null
        ? !1
        : o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(e) &&
            S() &&
            (b(t, n) || v(t, n));
    }
    function b(e, t) {
      return p.has(t) && e === "account_overview";
    }
    function v(e, t) {
      return c.has(t) && (e === "actions_column" || e === "os_score_hovercard");
    }
    function S() {
      return r("gkx")("7950");
    }
    function R() {
      return (
        o("AdsAIUtils").getIsAdsAIBetaM2AvailableOnCurrentSurface(
          "AdsEventGuidanceBanner",
        ) && S()
      );
    }
    function L() {
      return r("gkx")("11499");
    }
    function E(e) {
      var t;
      return r("MAIBAGP1MFREntrypointExpansionJan2026").eligible_mfrs.includes(
        e,
      ) && (t = r("qex")._("4522")) != null
        ? t
        : !1;
    }
    ((l.CONTEXTUAL_ENTRY_POINT_GUIDANCE_TYPES_IN_PROD = s),
      (l.CONTEXTUAL_ENTRY_POINT_GUIDANCE_TYPES_IN_DEV = u),
      (l.getIsInSituGuidanceTypeEligible = m),
      (l.getIsMAIBAGuidanceEntrypointAvailable = h),
      (l.getIsSomeAdObjectActive = y),
      (l.getIsMAIBAGP4GuidanceEntrypointAvailable = C),
      (l.getIsMAIBAGP4EntrypointAvailableInSYD = b),
      (l.getIsMAIBAGP4EntrypointAvailableInReporting = v),
      (l.getIsAdsAIGP4EntrypointsAvailable = S),
      (l.getIsAdsAIGP4PFREntrypointAvailable = R),
      (l.getIsUserEligibleForGP1MFRExpansionMar2026 = E));
  },
  98,
);
