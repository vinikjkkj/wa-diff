__d(
  "AdsRecommendationBidLimitedSensitiveExperimentUtils",
  [
    "AdsRecommendationBidGuidanceExperimentUtils",
    "AdsRecommendationBidLimitedStarvingExperimentUtils",
    "AdsRecommendationsExperimentUtils",
    "AdvertiserGuidanceCompositeQeExposureLoggerFalcoEvent",
    "AdvertiserGuidanceQEProjectStageUtils",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return r("justknobx")._("7515");
    }
    function s(e, t, n, a, i, l, s) {
      if (e == null || r("justknobx")._("1173")) return !1;
      if (r("gkx")("21423")) return !0;
      var u = o(
        "AdsRecommendationBidGuidanceExperimentUtils",
      ).getBoolMaybeWithBalancePassRate(
        i,
        l,
        r("gkx")("16326"),
        r("gkx")("16328"),
        {
          ad_account_id: e.account_id,
          exposure_surface: a,
          recommendation_type: "bid_limited_sensitive",
          recommendation_details: {
            ad_object_ids: JSON.stringify(t),
            extra_data: JSON.stringify(n),
            recommendation_stage: "mid_flight_recommendation",
            ad_object_level: s === 5 ? "L2" : s === 6 ? "L3" : null,
          },
        },
      );
      return o(
        "AdsRecommendationBidLimitedStarvingExperimentUtils",
      ).isDemandHBTinAATest()
        ? !1
        : u;
    }
    function u(e, t, n, a) {
      var i;
      if (e != null) {
        var l = n.some(function (e) {
          return e.recommendation_type === "bid_limited_sensitive";
        });
        if (l) {
          var s = t.some(function (e) {
              return e.recommendation_type === "bid_limited_sensitive";
            }),
            u =
              (i = t[0]) == null || (i = i.scoreLiftData) == null
                ? void 0
                : i.adAccountScore,
            c = o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
              a,
              "ad_account",
              !0,
            ),
            d = c.qeResult;
          r("AdvertiserGuidanceCompositeQeExposureLoggerFalcoEvent").log(
            function () {
              return {
                ad_account_id: e,
                exposure_surface: "actions_column_srm_debug",
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(d),
                recommendation_type: "bid_limited_sensitive",
                recommendation_details: {
                  in_filtered_recs: String(s),
                  account_score_null: String(u == null),
                  filtered_rec_count: String(t.length),
                  source_rec_count: String(n.length),
                },
              };
            },
          );
        }
      }
    }
    ((l.isBidLimitedSensitiveMFRV2Enabled = e),
      (l.getIsInBidLimitedSensitiveTestGroup = s),
      (l.logBidLimitedSensitiveSRMDebug = u));
  },
  98,
);
