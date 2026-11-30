__d(
  "AdsRecommendationCapiEventCoverageExperimentUtils",
  [
    "AdsRecommendationsExperimentUtils",
    "AdvertiserGuidanceQEProjectStageUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, a) {
      if (e == null) return !1;
      var i = o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
          r,
          "ad_account",
          a,
        ),
        l = i.qeResult,
        s = i.shouldRender;
      return (
        a ||
          o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(r, {
            ad_account_id: e.account_id,
            exposure_surface: t,
            recommendation_type: n == null ? void 0 : n.recommendation_type,
            qe_group: o(
              "AdsRecommendationsExperimentUtils",
            ).getQEGroupFromCompositeUtilsResult(l),
            recommendation_details: {
              ad_object_ids: JSON.stringify(
                n == null ? void 0 : n.ad_object_ids,
              ),
              extra_data: JSON.stringify(n == null ? void 0 : n.extra_data),
              recommendation_stage: "mid_flight_recommendation",
            },
          }),
        s
      );
    }
    l.isInMidFlightCapiEventCoverageVisibleGroup = e;
  },
  98,
);
