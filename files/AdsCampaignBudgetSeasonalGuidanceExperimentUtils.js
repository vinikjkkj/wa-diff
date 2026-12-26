__d(
  "AdsCampaignBudgetSeasonalGuidanceExperimentUtils",
  [
    "AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, o, a, i) {
      if ((n === void 0 && (n = !1), e == null)) return !1;
      if (r("gkx")("21423")) return !0;
      if (r("justknobx")._("5548")) return !1;
      var l = m(),
        s = d(n, r("gkx")("12427"), {
          ad_account_id: e,
          experiment: l
            ? "low_cost_budget_seasonal_guidance_h1_2026_aa_test"
            : "low_cost_budget_seasonal_guidance_h1_2026_inline_prod_test",
          event: "gen_qe_and_log_exposure",
          qe_group: "null",
          recommendation_type: "budget_seasonal_guidance",
          exposure_surface: o != null ? o : "null",
          experiment_extra_data: babelHelpers.extends({}, i, {
            ad_object_level: a === 5 ? "L2" : a === 6 ? "L3" : "null",
            campaign_ids: a === 5 ? JSON.stringify(t) : null,
            campaign_group_ids: a === 6 ? JSON.stringify(t) : null,
          }),
        });
      return l ? !1 : s;
    }
    function s(e, t, n, o, a) {
      if (e == null) return !1;
      if (r("gkx")("21423")) return !0;
      if (r("justknobx")._("5548")) return !1;
      var i = m(),
        l = d(!1, r("gkx")("12427"), {
          ad_account_id: e,
          experiment: i
            ? "low_cost_budget_seasonal_guidance_h1_2026_ppp_aa_test"
            : "low_cost_budget_seasonal_guidance_h1_2026_ppp_prod_test",
          event: "gen_qe_and_log_exposure",
          qe_group: "null",
          recommendation_type: "budget_seasonal_guidance",
          exposure_surface: n != null ? n : "null",
          experiment_extra_data: babelHelpers.extends({}, a, {
            ad_object_level: o === 5 ? "L2" : o === 6 ? "L3" : "null",
            campaign_ids: o === 5 ? JSON.stringify(t) : null,
            campaign_group_ids: o === 6 ? JSON.stringify(t) : null,
          }),
        });
      return i ? !1 : l;
    }
    function u() {
      return r("gkx")("11372");
    }
    function c() {
      return r("gkx")("11309");
    }
    function d(e, t, n) {
      var o = r("qex")._("4504");
      if ((o === !0 && !t) || o == null) return !1;
      if (!e) {
        var a = r("qex")._("4209");
        r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
          function () {
            return babelHelpers.extends({}, n, {
              qe_group: o === !0 ? "test" : o === !1 ? "control" : "null",
            });
          },
        );
      }
      return o === !0;
    }
    function m() {
      return !1;
    }
    ((l.isInBudgetSeasonalGuidanceTestGroupForInlineCard = e),
      (l.isInBudgetSeasonalGuidanceTestGroupForPPP = s),
      (l.isLowCostBudgetSeasonalRecommendationInlineContainerEnabled = u),
      (l.isLowCostBudgetSeasonalRecommendationPPPContainerEnabled = c));
  },
  98,
);
