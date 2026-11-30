__d(
  "AdsRecommendationPostAdoptionBudgetScalingExperimentUtils",
  [
    "AdsRecommendationsExperimentUtils",
    "AdvertiserGuidanceQEProjectStageUtils",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o) {
      return e == null
        ? !1
        : r("gkx")("14895")
          ? !0
          : s(e, t, n, o) || u(e, t, n, o);
    }
    function s(e, t, n, a) {
      var i =
          t === "guidance_hub_v3"
            ? "post_adoption_budget_scaling_mfr_syd"
            : "post_adoption_budget_scaling_mfr_amd",
        l = o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
          i,
          "ad_account",
          !0,
        ),
        s = l.qeResult,
        u = l.shouldRender,
        c = o(
          "AdsRecommendationsExperimentUtils",
        ).getQEGroupFromCompositeUtilsResult(s);
      return c === "test"
        ? r("gkx")("23143")
          ? (a ||
              (o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
                i,
                "ad_account",
                a,
              ),
              o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(i, {
                ad_account_id: e.account_id,
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(s),
                exposure_surface: t,
                recommendation_type: "post_adoption_budget_scaling",
                recommendation_details: { ad_object_ids: JSON.stringify(n) },
              })),
            u)
          : !1
        : (c === "control" &&
            r("gkx")("22938") &&
            !a &&
            (o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
              i,
              "ad_account",
              a,
            ),
            o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(i, {
              ad_account_id: e.account_id,
              qe_group: o(
                "AdsRecommendationsExperimentUtils",
              ).getQEGroupFromCompositeUtilsResult(s),
              exposure_surface: t,
              recommendation_type: "post_adoption_budget_scaling",
              recommendation_details: { ad_object_ids: JSON.stringify(n) },
            })),
          u);
    }
    function u(e, t, n, a) {
      var i =
          t === "guidance_hub_v3"
            ? "post_adoption_budget_scaling_mfr_hs_syd"
            : "post_adoption_budget_scaling_mfr_hs_amd",
        l = o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
          i,
          "ad_account",
          !0,
        ),
        s = l.qeResult,
        u = l.shouldRender,
        c = o(
          "AdsRecommendationsExperimentUtils",
        ).getQEGroupFromCompositeUtilsResult(s);
      return c === "test"
        ? r("gkx")("26019")
          ? (a ||
              (o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
                i,
                "ad_account",
                a,
              ),
              o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(i, {
                ad_account_id: e.account_id,
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(s),
                exposure_surface: t,
                recommendation_type: "post_adoption_budget_scaling",
                recommendation_details: { ad_object_ids: JSON.stringify(n) },
              })),
            u)
          : !1
        : (c === "control" &&
            r("gkx")("26020") &&
            !a &&
            (o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
              i,
              "ad_account",
              a,
            ),
            o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(i, {
              ad_account_id: e.account_id,
              qe_group: o(
                "AdsRecommendationsExperimentUtils",
              ).getQEGroupFromCompositeUtilsResult(s),
              exposure_surface: t,
              recommendation_type: "post_adoption_budget_scaling",
              recommendation_details: { ad_object_ids: JSON.stringify(n) },
            })),
          u);
    }
    l.getIsInMidflightPostAdoptionBudgetScalingVisibleGroup = e;
  },
  98,
);
