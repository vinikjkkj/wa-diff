__d(
  "AdsRecommendationBidLimitedStarvingExperimentUtils",
  [
    "AdsRecommendationAutobidToManualBidExperimentUtils",
    "AdsRecommendationBidLimitedSensitiveExperimentUtils",
    "AdsRecommendationsExperimentUtils",
    "AdvertiserGuidanceCompositeQeExposureLoggerFalcoEvent",
    "AdvertiserGuidanceQEProjectStageUtils",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, o, a, i) {
      return !(e == null || r("justknobx")._("1910"));
    }
    function s(t, n, a, i) {
      return r("justknobx")._("1447")
        ? !1
        : a === "BID_BID_LIMITED"
          ? r("justknobx")._("1910")
            ? !1
            : e(t, [n], null, "bid_column", i, !1)
          : a === "BID_SCALE_OPP"
            ? r("justknobx")._("1173")
              ? !1
              : o(
                  "AdsRecommendationBidLimitedSensitiveExperimentUtils",
                ).getIsInBidLimitedSensitiveTestGroup(
                  t,
                  [n],
                  null,
                  "bid_column",
                  i,
                  !1,
                  5,
                )
            : a === "BID_MANUAL_BID_CANDIDATE"
              ? r("justknobx")._("5088")
                ? !1
                : o(
                    "AdsRecommendationAutobidToManualBidExperimentUtils",
                  ).getIsInAutobidToManualBidTestGroup(
                    t == null ? void 0 : t.account_id,
                    [n],
                    null,
                    "bid_column",
                    i,
                    !1,
                    5,
                  )
              : !1;
    }
    function u(e, t, n, a) {
      var i;
      if (e != null) {
        var l = n.some(function (e) {
          return e.recommendation_type === "bid_limited_starving";
        });
        if (l) {
          var s = t.some(function (e) {
              return e.recommendation_type === "bid_limited_starving";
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
                recommendation_type: "bid_limited_starving",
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
    function c() {
      return !1;
    }
    ((l.getIsInBidLimitedStarvingTestGroup = e),
      (l.getIsAccountInBiddingInsights2026H1 = s),
      (l.logBidLimitedStarvingSRMDebug = u),
      (l.isDemandHBTinAATest = c));
  },
  98,
);
