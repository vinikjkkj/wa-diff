__d(
  "CTDAdsOptimizationStoreUtils",
  [
    "AdsPageStore",
    "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
    "gkx",
    "justknobx",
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
            : null,
        a =
          (n =
            o == null
              ? void 0
              : o.is_ctd_purchase_optimization_goal_eligible) != null
            ? n
            : !1;
      return (s(o), a ? r("gkx")("15078") : !1);
    }
    function s(e) {
      var t =
        e == null
          ? void 0
          : e.ctd_purchase_optimization_eligibility_expansion_universe;
      if (t != null)
        switch (t) {
          case "ctd_po_post_ucd_expansion":
            r("qex")._("2599");
            break;
          default:
            return;
        }
    }
    function u(e) {
      return e.is_eligible_for_ctd_sd_defaulting_md_expansion !== !0
        ? !1
        : r("qex")._("1822") === !0;
    }
    function c(e, t) {
      if (r("justknobx")._("6990"))
        return (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep("feature_disabled", t),
          !1
        );
      var n = e.is_eligible_for_ctd_sd_defaulting_ig_only_responsive;
      if (n !== !0)
        return (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
            n === !1
              ? "backend_eligibility_false"
              : "backend_eligibility_missing",
            t,
          ),
          !1
        );
      (o(
        "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
      ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
        "backend_eligibility_passed",
        t,
      ),
        o(
          "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
        ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep("qe_call_started", t));
      var a;
      try {
        a = r("qex")._("4537");
      } catch (e) {
        throw (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
            "qe_call_exception",
            t,
          ),
          e
        );
      }
      return (
        o(
          "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
        ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
          a === !0
            ? "qe_call_returned_true"
            : a === !1
              ? "qe_call_returned_false"
              : "qe_call_returned_missing",
          t,
        ),
        a === !0
      );
    }
    function d(e) {
      return (
        e.is_linked_ig_account_eligible_for_ctd_sd_defaulting_based_on_purchases ===
        !0
      );
    }
    ((l.getIsCTDPurchaseOptimizationGoalEligible = e),
      (l.getIsEligibleForCTDSDDefaultingMDExpansion = u),
      (l.getIsEligibleForCTDSDDefaultingIGOnlyResponsive = c),
      (l.getIsEligibleForCTDSDDefaultingBasedOnPurchases = d));
  },
  98,
);
