__d(
  "CTMAdsOptimizationStoreUtils",
  [
    "AdCampaignDestination",
    "AdsPageStore",
    "CtxAdvertiserQeHbtExposureFalcoEvent",
    "CurrentAdAccount",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        o =
          e != null
            ? (t = r("AdsPageStore").getLoadObject(e)) == null
              ? void 0
              : t.getValue()
            : null;
      return (n =
        o == null
          ? void 0
          : o.is_ctm_purchase_conversions_optimization_goal_eligible) != null
        ? n
        : !1;
    }
    function s(e) {
      var t,
        n =
          e != null
            ? (t = r("AdsPageStore").getLoadObject(e)) == null
              ? void 0
              : t.getValue()
            : null;
      return (
        (n == null ? void 0 : n.is_eligible_for_ctm_po_law_defaulting) === !0
      );
    }
    function u(e) {
      var t,
        n,
        o =
          e != null
            ? (t = r("AdsPageStore").getLoadObject(e)) == null
              ? void 0
              : t.getValue()
            : null;
      return (n =
        o == null
          ? void 0
          : o.is_ctm_purchase_optimization_dfo_everywhere_eligible) != null
        ? n
        : !1;
    }
    function c(e) {
      var t,
        n,
        o =
          e != null
            ? (t = r("AdsPageStore").getLoadObject(e)) == null
              ? void 0
              : t.getValue()
            : null;
      return (n =
        o == null
          ? void 0
          : o.is_ctm_purchase_optimization_dfo_everywhere_eligible_tier2) !=
        null
        ? n
        : !1;
    }
    function d(e) {
      var t,
        n,
        o,
        a =
          e != null
            ? (t = r("AdsPageStore").getLoadObject(e)) == null
              ? void 0
              : t.getValue()
            : null,
        i = a == null ? void 0 : a.ctm_purchase_eligibility_tags;
      return (i != null && i.includes("signal_based")) ||
        (i != null && i.includes("tier1")) ||
        (i != null && i.includes("post_ucd_do_signal"))
        ? !1
        : ((n = i == null ? void 0 : i.includes("tier2")) != null ? n : !1) ||
            ((o = i == null ? void 0 : i.includes("tier3")) != null ? o : !1);
    }
    var m = "ctx_restricted_data_suppressed";
    function p(e) {
      var t,
        n,
        o =
          e != null
            ? (t = r("AdsPageStore").getLoadObject(e)) == null
              ? void 0
              : t.getValue()
            : null;
      return (o == null || (n = o.ctx_default_optimization_goal_configs) == null
        ? void 0
        : n.some(function (e) {
            return (
              e.destination_type === r("AdCampaignDestination").MESSENGER &&
              e.defaulting_source === m
            );
          })) === !0
        ? !1
        : _(e);
    }
    function _(e) {
      var t,
        n =
          e != null
            ? (t = r("AdsPageStore").getLoadObject(e)) == null
              ? void 0
              : t.getValue()
            : null;
      if (n == null) return !1;
      if (n.is_ctm_purchase_conversions_optimization_phase2_eligible === !0)
        return !0;
      var o =
          n == null
            ? void 0
            : n.is_ctm_purchase_optimization_model_based_defaulting_use_po_or_po_outcome_eligible,
        a =
          n == null
            ? void 0
            : n.is_ctm_purchase_optimization_model_based_defaulting_po_spending_eligible,
        i =
          n == null
            ? void 0
            : n.is_ctm_purchase_optimization_model_based_defaulting_po_outcome_eligible;
      if (o === !0 || a === !0 || i === !0) {
        var l = r("qex")._("4202") === !0,
          s = r("qex")._("4653") === !0,
          u = r("qex")._("4204") === !0;
        return (o === !0 && l) || (a === !0 && s) || (i === !0 && u);
      }
      return !1;
    }
    function f(e, t) {
      var n = r("gkx")("15923");
      if (n) {
        var o = r("gkx")("23790");
        return o
          ? e === !0
            ? r("qex")._("3874") === !0
            : r("qex")._("3877") === !0
          : e === !0
            ? r("qex")._("5278") === !0
            : r("qex")._("5279") === !0;
      } else
        return (
          e === !0 &&
            t != null &&
            r("CtxAdvertiserQeHbtExposureFalcoEvent").log(function () {
              return {
                condition: "control",
                feature_name: "ctm_po_dfo_everywhere_tier2",
                hbt_name: "ctm_po_ad_account_id_bundle_2026h1",
                unit_id: t,
                unit_type: "ad_account_id",
              };
            }),
          !1
        );
    }
    function g(e) {
      if (e === !0) {
        var t = r("qex")._("2781") === !0,
          n = r("gkx")("28743");
        return t || n;
      }
      var o = r("qex")._("2981") === !0,
        a = r("gkx")("28744");
      return o || a;
    }
    function h(e) {
      var t,
        n,
        o =
          e != null
            ? (t = r("AdsPageStore").getLoadObject(e)) == null
              ? void 0
              : t.getValue()
            : null,
        a = o == null ? void 0 : o.ctm_purchase_eligibility_tags;
      return (a != null && a.includes("signal_based")) ||
        (a != null && a.includes("tier1"))
        ? !1
        : (n = a == null ? void 0 : a.includes("post_ucd_do_signal")) != null
          ? n
          : !1;
    }
    function y(e) {
      return C(e);
    }
    function C(e) {
      if (e) {
        var t = r("gkx")("27614"),
          n = r("gkx")("11835");
        return (
          n ||
            (r("qex")._("510"),
            r("CtxAdvertiserQeHbtExposureFalcoEvent").log(function () {
              var e;
              return {
                condition: t ? "test" : "control",
                feature_name: "ctm_po_post_ucd_doiv2",
                hbt_name: "ctx_dfo_hoh_h2_2026",
                unit_id: (e = r("CurrentAdAccount").getID()) != null ? e : "",
                unit_type: "ad_account_id",
              };
            })),
          t
        );
      }
      return r("gkx")("27621");
    }
    ((l.getIsCTMPurchaseConversionsOptimizationGoalEligible = e),
      (l.getIsEligibleForCTMPOLAWDefaulting = s),
      (l.getIsCTMPurchaseConversionsOptimizationGoalDFOEverywhereEligible = u),
      (l.getIsCTMPurchaseConversionsOptimizationGoalDFOEverywhereEligibleTier2 =
        c),
      (l.getIsCTMPurchaseConversionsOptimizationGoalDFOEverywhereEligibleTier2And3Only =
        d),
      (l.getIsLegacyPhase2PurchaseDefaultingFallbackEligible = p),
      (l.getIsPhase2PurchaseConversionsOptimizationEligible = _),
      (l.getIsPassingCTMPurchaseOptimizationDFOEverywhereTier2QE = f),
      (l.getIsPassingCTMPurchaseOptimizationDFOEverywhereTier2And3QE = g),
      (l.getIsCTMPurchaseConversionsOptimizationGoalPostUCDDOEligible = h),
      (l.getIsPassingCTMPurchaseOptimizationPostUCDDOQE = y));
  },
  98,
);
