__d(
  "AdsRecommendationAdoptSingleMediaAdFormatBundleExperimentUtils",
  [
    "AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent",
    "AdsRecommendationsExperimentUtils",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      if (e == null) return !1;
      if (r("gkx")("14929")) return !0;
      var a = n ? r("qex")._("5388") : r("qex")._("5389");
      return (
        n ||
          r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
            function () {
              return {
                ad_account_id: e.account_id,
                experiment:
                  "midflight_adopt_single_media_ad_format_bundle_launch_test",
                event: "gen_qe_and_log_exposure",
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(a),
                recommendation_type: "adopt_single_media_ad_format_bundle",
                recommendation_stage: "mid_flight_recommendation",
                exposure_surface: t,
              };
            },
          ),
        a === !0
      );
    }
    l.getIsInMidflightAdoptSingleMediaAdFormatBundleVisibleGroup = e;
  },
  98,
);
