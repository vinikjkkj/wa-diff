__d(
  "AdsZeroOutcomeBudgetDefaultUtils",
  [
    "AdsDPEMinBudgetExperiment2026H1ExpansionSitevarConfig",
    "AdsDuplicationGuidanceSMBBudgetDataProvider",
    "AdsGuidanceOutcomeForecasterPFRBudgetRecommendationDataProvider",
    "AdsGuidanceZeroOutcomeBudgetRecommendationDataProvider",
    "AdsInterfacesLogger",
    "AdsMinBudgetExperimentCohort",
    "Currency",
    "Laminar",
    "first",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = o("Currency").getOffset(t) / o("Currency").getOffset("USD");
      return Math.ceil(e / (500 * n)) * (500 * n);
    }
    function s(e, t) {
      var n = o("Currency").getOffset(t) / o("Currency").getOffset("USD");
      return Math.ceil(e / (100 * n)) * (100 * n);
    }
    function u(e, t, n) {
      var r = o("Currency").getOffset(n) / o("Currency").getOffset("USD"),
        a = e * r * t;
      return a;
    }
    function c(e) {
      var t,
        n = e.min_daily_budget,
        a = e.tax_country;
      if (a == null) return n;
      var i = r("AdsDPEMinBudgetExperiment2026H1ExpansionSitevarConfig"),
        l =
          ((t = i.country_enabled) == null ? void 0 : t[a != null ? a : ""]) ===
          !0,
        s = a != null ? i.country_to_min_budget_thresholds_by_cpm[a] : null;
      if (!l || s == null) return n;
      var c = s.high_cpm,
        d = o("AdsMinBudgetExperimentCohort").getMinBudgetExperimentCohort(!1),
        m = {
          conservative: c.conservative,
          recommended: c.recommended,
          aggressive: c.aggressive,
        };
      if (d == null) return n;
      var p = m[d];
      return p == null ? n : u(e.account_currency_ratio_to_usd, p, e.currency);
    }
    function d(e, t, n, a, i, l, s) {
      var u = o("Laminar").useProvider(
          r("AdsGuidanceZeroOutcomeBudgetRecommendationDataProvider"),
        ),
        d = o("Laminar").useProvider(
          r("AdsGuidanceOutcomeForecasterPFRBudgetRecommendationDataProvider"),
        ),
        m = o("Laminar").useProvider(
          r("AdsDuplicationGuidanceSMBBudgetDataProvider"),
        ),
        p = m == null ? void 0 : m.adoptedSMBAdObjectIDs,
        _ = r("first")(s != null ? s : []),
        f = _ != null && p != null && p.has(_),
        g = l === !0 ? "_v2" : "";
      if (t == null) return !1;
      if (f === !0)
        return (
          r("AdsInterfacesLogger").log({
            eventName:
              "ads_zero_outcome_budget_defaulting_all_objectives_notice_impression",
            data: {
              message: "du_smb_budget_guidance_hide_L2_notice" + g,
              new_value: t,
              current_target_currency: n,
              objective: a,
              promoted_object_type: i,
            },
          }),
          !1
        );
      if (u.isZeroOutcomeGuidanceCardVisible)
        return (
          r("AdsInterfacesLogger").log({
            eventName:
              "ads_zero_outcome_budget_defaulting_all_objectives_notice_impression",
            data: {
              message: "zo_pfr_hide_L2_notice" + g,
              old_value: u.recommendedBudget,
              new_value: t,
              current_target_currency: n,
              objective: a,
              promoted_object_type: i,
            },
          }),
          !1
        );
      if (d.isL2RecommendationVisible)
        return (
          r("AdsInterfacesLogger").log({
            eventName:
              "ads_zero_outcome_budget_defaulting_all_objectives_notice_impression",
            data: {
              message: "of_pfr_hide_L2_notice" + g,
              new_value: t,
              current_target_currency: n,
              objective: a,
              promoted_object_type: i,
            },
          }),
          !1
        );
      var h = c(e);
      return t < h
        ? (r("AdsInterfacesLogger").log({
            eventName:
              "ads_zero_outcome_budget_defaulting_all_objectives_notice_impression",
            data: {
              message: "min_budget_hide_L2_notice" + g,
              old_value: h,
              new_value: t,
              current_target_currency: n,
              objective: a,
              promoted_object_type: i,
            },
          }),
          !1)
        : !0;
    }
    ((l.roundUpToNearestFive = e),
      (l.roundUpToNearestOne = s),
      (l.convertUSDToAccountCurrency = u),
      (l.getMinDailyBudgetExperimental = c),
      (l.useEligibleForBudgetDefaultNotice = d));
  },
  98,
);
