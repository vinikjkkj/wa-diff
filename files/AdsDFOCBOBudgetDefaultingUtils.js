__d(
  "AdsDFOCBOBudgetDefaultingUtils",
  [
    "AdsAPIOptimizationGoals",
    "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
    "AdsDFOBudgetGuidanceUtils",
    "AdsDefaultPageDataProvider",
    "ClickToMessageCTMAdoptionFeatureGating",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i, l, c) {
      var d;
      if (
        e == null ||
        (a === r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION &&
          !o(
            "ClickToMessageCTMAdoptionFeatureGating",
          ).enableCTXCBOBudgetGuidanceQE(
            !1,
            "DFOCBOBudgetDefaulting",
            "getDFODefaultBudgetAtCBOEditing",
          ))
      )
        return null;
      var m =
        t != null
          ? t
          : (d = r("AdsDefaultPageDataProvider")()
                .get(e.account_id)
                .getValue()) == null
            ? void 0
            : d.pageID;
      if (i === "daily") return s(e, m, n, a);
      if (i === "lifetime") {
        var p = o(
          "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
        ).getDurationFromCampaign(l, c, e);
        return u(e, m, n, a, p);
      }
      return null;
    }
    function s(e, t, n, r) {
      var a,
        i = o(
          "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
        ).getCTXCBOBudgetRecommendationOverridesIfLoaded(
          e.account_id,
          t,
          n,
          r,
        ).dfo,
        l =
          (a = o(
            "AdsDFOBudgetGuidanceUtils",
          ).getDFOSABRBudgetRecommendationByPageID(t, n, r, !0, i)) == null
            ? void 0
            : a.budget,
        s = o("AdsDFOBudgetGuidanceUtils").getDFOZOBudgetRecommendation(
          t,
          n,
          r,
          !0,
          i,
        ),
        u = Math.max(l != null ? l : 0, s != null ? s : 0);
      return u <= 0
        ? null
        : o(
            "AdsClickToMessageBudgetGuidanceInCBOFlowStoreUtils",
          ).getRecommendedGroupBudget(e, u, !1, null, 1);
    }
    function u(e, t, n, r, o) {
      var a = s(e, t, n, r),
        i = o === 0 ? 1 : o;
      return a == null || i == null || i <= 0 ? null : a * i;
    }
    l.getDFODefaultBudgetAtCBOEditing = e;
  },
  98,
);
