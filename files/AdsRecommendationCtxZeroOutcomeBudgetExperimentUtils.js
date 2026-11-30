__d(
  "AdsRecommendationCtxZeroOutcomeBudgetExperimentUtils",
  [
    "AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent",
    "AdsRecommendationsExperimentUtils",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i) {
      if (e == null || !r("justknobx")._("7206")) return !1;
      if (r("gkx")("14015")) return !0;
      var l = a ? r("qex")._("3847") : r("qex")._("4027");
      return (
        a ||
          r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
            function () {
              return {
                ad_account_id: e.account_id,
                experiment: "midflight_ctx_zero_outcome_budget_launch_test",
                event: "gen_qe_and_log_exposure",
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(l),
                recommendation_type: "ctx_zo_cbo",
                recommendation_stage: "mid_flight_recommendation",
                exposure_surface: t,
                experiment_extra_data: {
                  ad_object_id: n.join(","),
                  ad_object_level: i == null ? void 0 : i.join(","),
                },
              };
            },
          ),
        l === !0
      );
    }
    l.getIsInMidflightCtxZeroOutcomeBudgetVisibleGroup = e;
  },
  98,
);
