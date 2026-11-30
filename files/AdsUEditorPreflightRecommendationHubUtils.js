__d(
  "AdsUEditorPreflightRecommendationHubUtils",
  [
    "AdsAdoptSingleMediaAdFormatBundleQEUtils",
    "AdsApluscStandardEnhancementBundleQEUtils",
    "AdsApluscStandardEnhancementsBundleVisibilityUtils",
    "AdsPreflightRecommendationPluginType",
    "AdsUEditorPreflightRecommendationPerformanceScoreUtils",
    "gkx",
    "memoize",
    "uuidv4",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t, n) {
        if (!r("gkx")("13496")) return t;
        var e = new Map(t);
        return (
          ["atleast_six_placements", "advantage_plus_placement"].forEach(
            function (r) {
              var o = t.get(r);
              if (o != null) {
                var a = o.filter(function (e) {
                  return n.get(e) === !1;
                });
                a.length === 0 ? e.delete(r) : e.set(r, a);
              }
            },
          ),
          e
        );
      },
      s = ["aplusc_standard_enhancements_bundle"],
      u = function (t, n, a, i, l, u, d, m, p) {
        var e =
          t.find(function (e) {
            return e.key === "advantage_plus_creative" && n.has(e.key);
          }) != null;
        return t.filter(function (t) {
          if (!n.has(t.key)) return !1;
          if (t.key === "product_extensions_guidance") {
            var _,
              y,
              C =
                (_ = n.get("adopt_single_media_ad_format_bundle")) != null
                  ? _
                  : [],
              b = (y = n.get(t.key)) != null ? y : [],
              v =
                C.length > 0 &&
                b.length > 0 &&
                b.every(function (e) {
                  return C.includes(e);
                }) &&
                o(
                  "AdsAdoptSingleMediaAdFormatBundleQEUtils",
                ).getIsPreflightFormatsBundleContainerEnabled() === !0 &&
                o(
                  "AdsAdoptSingleMediaAdFormatBundleQEUtils",
                ).getIsInPreflightFormatsBundleTestGroup(
                  l == null ? void 0 : l.account_id,
                  u.adgroupIDs,
                  !1,
                ) === !0;
            if (v) return !1;
          }
          if (i != null) {
            if (f.includes(t.key))
              return t.getVisibility(
                a,
                l,
                u,
                d,
                m,
                p == null ? void 0 : p.get(t.key),
              );
            var S = o(
              "AdsUEditorPreflightRecommendationPerformanceScoreUtils",
            ).getPerformanceScoreForRecType(
              [t.recommendationTypeForLogging],
              i,
            );
            if (S === 0) {
              if (r("gkx")("8042"))
                return t.getVisibility(
                  a,
                  l,
                  u,
                  d,
                  m,
                  p == null ? void 0 : p.get(t.key),
                );
              if (a === !0 && s.includes(t.key)) {
                var R;
                c(l == null ? void 0 : l.account_id, u.adgroupIDs, t.key, p, a);
                var L =
                    p != null && p.has(t.key)
                      ? p == null
                        ? void 0
                        : p.get(t.key)
                      : null,
                  E = (
                    (R = L == null ? void 0 : L.child_rec_types) != null
                      ? R
                      : []
                  ).some(function (e) {
                    return e !== "aplusc_flexible_media";
                  });
                E &&
                  o(
                    "AdsApluscStandardEnhancementBundleQEUtils",
                  ).getIsInPreflightApluscBundleTestGroup(
                    l == null ? void 0 : l.account_id,
                    u.adgroupIDs,
                    a,
                    o(
                      "AdsApluscStandardEnhancementBundleQEUtils",
                    ).getApluscBundlePocketDeltoidVariant(e),
                  );
              }
              return (
                a === !0 &&
                  t.key === "adopt_ctx_recommended_template_bundle" &&
                  t.getVisibility(
                    !0,
                    l,
                    u,
                    d,
                    m,
                    p == null ? void 0 : p.get(t.key),
                  ),
                !1
              );
            }
          }
          if (m === !0 && g.includes(t.key)) return !1;
          if (
            t.key === "asc_automation" ||
            t.key === "cbo2_advantage_campaign_budget"
          )
            return t.getVisibility(
              a,
              l,
              u,
              d,
              m,
              p == null ? void 0 : p.get(t.key),
            );
          if (
            !h.includes(t.key) &&
            t.key !== "wtwa_upsell_in_duplication" &&
            t.key !== "web_engaged_view_conversions" &&
            t.key !== "advantage_plus_creative" &&
            t.key !== "aplusc_standard_enhancements_bundle" &&
            t.key !== "adopt_creative_audience_pairing" &&
            t.key !== "lead_ads_dfca_lookalike_adoption" &&
            t.key !== "adopt_related_media_suggestions" &&
            t.key !== "capi_event_coverage" &&
            t.key !== "advantage_device_guidance" &&
            t.key !== "adopt_ctx_recommended_template_bundle" &&
            t.key !== "convert_instant_form_lo_to_lead_gen_plus"
          )
            return !0;
          if (t.key === "aplusc_standard_enhancements_bundle") {
            var k,
              I =
                c(
                  l == null ? void 0 : l.account_id,
                  u.adgroupIDs,
                  t.key,
                  p,
                  a,
                ) === !0,
              T =
                p != null && p.has(t.key)
                  ? p == null
                    ? void 0
                    : p.get(t.key)
                  : null,
              D = !1,
              x = (
                (k = T == null ? void 0 : T.child_rec_types) != null ? k : []
              ).some(function (e) {
                return e !== "aplusc_flexible_media";
              });
            x &&
              (D =
                o(
                  "AdsApluscStandardEnhancementBundleQEUtils",
                ).getIsInPreflightApluscBundleTestGroup(
                  l == null ? void 0 : l.account_id,
                  u.adgroupIDs,
                  a,
                  o(
                    "AdsApluscStandardEnhancementBundleQEUtils",
                  ).getApluscBundlePocketDeltoidVariant(e),
                ) === !0);
            var $ = o(
              "AdsApluscStandardEnhancementsBundleVisibilityUtils",
            ).getDisplayableChildren({
              serverEligibleCreativeFeatures:
                T == null ? void 0 : T.eligible_creative_features,
              serverChildRecTypes: T == null ? void 0 : T.child_rec_types,
              cfpToolStates: null,
              enrolledCreativeFeatures: [],
              isApluscSEBundleTest: D,
              isApluscFMTest: I,
            });
            return (I || D) && $.recTypes.length > 0;
          }
          return t.getVisibility(
            a,
            l,
            u,
            d,
            m,
            p == null ? void 0 : p.get(t.key),
          );
        });
      };
    function c(e, t, n, r, a) {
      if (n === "aplusc_standard_enhancements_bundle") {
        var i,
          l = r != null && r.has(n) ? (r == null ? void 0 : r.get(n)) : null;
        if (
          l != null &&
          (i = l.child_rec_types) != null &&
          i.includes("aplusc_flexible_media") &&
          o(
            "AdsApluscStandardEnhancementBundleQEUtils",
          ).getIsInApluscFlexibleMediaCompositeQETestGroup(
            e,
            t,
            a,
            "pfr_hub",
          ) === !0
        )
          return !0;
      }
      return !1;
    }
    function d(e, t, n) {
      if (n == null || n.length === 0) return !1;
      var r = e.get(t);
      return r == null
        ? !1
        : n.every(function (e) {
            return r.has(e);
          });
    }
    var m = r("memoize")(function () {
      return r("uuidv4")();
    });
    function p(e) {
      switch (e) {
        case o("AdsPreflightRecommendationPluginType").PFRGuidanceTypes
          .RECOMMENDATION:
          return "recommendation-personal";
        case o("AdsPreflightRecommendationPluginType").PFRGuidanceTypes
          .RECOMMENDATION_NEW_PRODUCT_AND_FEATURES:
          return "new-products-and-features";
        case o("AdsPreflightRecommendationPluginType").PFRGuidanceTypes.ERROR:
          return "error";
        case o("AdsPreflightRecommendationPluginType").PFRGuidanceTypes.WARNING:
          return "warning";
      }
    }
    var _ = function (t, n, r, o, a, i) {
        var e = t.get("advantage_plus_audience"),
          l = e == null;
        e != null && e.length > 0 && (l = e.length < r.length);
        var s = t.get("advantage_plus_placement"),
          u = t.get("atleast_six_placements"),
          c = t.get("cbo2_advantage_campaign_budget"),
          d = t.get("ad_set_budget_sharing_guidance"),
          m = n.get("asc_automation"),
          p = !1,
          _ = !1,
          f = !1;
        if (m) {
          var g;
          (g = m.extra_data_asc) == null ||
            g.forEach(function (e) {
              ((e == null
                ? void 0
                : e.advantage_campaign_budget_eligible_ids.length) >= 1 &&
                (f = !0),
                (e == null
                  ? void 0
                  : e.advantage_plus_audience_eligible_ids.length) >= 1 &&
                  (_ = !0),
                (e == null
                  ? void 0
                  : e.automatic_placements_eligible_ids.length) >= 1 &&
                  (p = !0));
            });
        }
        var h = r.length === 1;
        return {
          isAdvantageAudienceEnabled: l && !_,
          isAdvantageBudgetEnabled:
            (c == null && d == null && i === !0 && !f) || h,
          isAdvantagePlacementEnabled: s == null && u == null && !p && !o,
        };
      },
      f = [
        "conversion_leads_optimization",
        "signals_down_funnel_event_optimization",
        "ctx_ctmpo_upgrade",
        "broadgeo_am_upsell_guidance",
        "ctx_multi_message_destination",
        "vo_vt_1d_defaulting",
        "ig_surfaces_manual_placements",
        "gen_ai_mvp",
        "ctx_ctwapo_upgrade",
        "ctm_leads_optimization_upsell",
        "shops_ads_saoff",
        "pixelless_lpv_optimization_goal",
        "catalog_dynamic_media",
        "ctx_value_optimization_ctm_po_to_vo",
        "website_and_instant_form_l2",
        "in_app_ad_impression_roas_android",
        "partnership_ads_dynamic_header",
        "promo_ads_upsell_guidance",
        "email_capture_upsell_guidance",
        "website_and_calls_upsell",
        "ctd_purchase_optimization",
        "ctd_leads_optimization",
        "b2p_messaging_upsell",
        "opt_into_chat_on_whatsapp_post_lead",
        "web_engaged_view_conversions",
        "call_ads_l2_dayparting",
        "product_extensions_guidance",
        "adopt_sms_verification_for_lead_quality",
        "adopt_single_media_ad_format_bundle",
        "adopt_related_media_suggestions",
        "marketing_messages",
        "placements_bundle",
        "advantage_plus_placement",
        "atleast_six_placements",
        "advantage_device_guidance",
        "convert_instant_form_lo_to_lead_gen_plus",
      ],
      g = ["mixed_formats"],
      h = [
        "delivery_dependent_creative_limited",
        "creative_fatigue",
        "scale_good_campaign",
        "budget_limited",
      ];
    function y(e, t, n, r) {
      switch (e) {
        case "campaign":
          return t;
        case "ad_set":
          return n;
        case "ad":
          return r;
        default:
          return [];
      }
    }
    ((l.filterAdvantagePlusPlacementCampaignGuidance = e),
      (l.filterPlugins = u),
      (l.isRecommendationDismissed = d),
      (l.getPFRHubRequestUUID = m),
      (l.getGuidanceCardStatusFromGuidanceType = p),
      (l.computeAdvantageStateFromEligibleGuidanceMap = _),
      (l.getAdObjectsForAdObjectLevel = y));
  },
  98,
);
