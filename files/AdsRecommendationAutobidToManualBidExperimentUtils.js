__d(
  "AdsRecommendationAutobidToManualBidExperimentUtils",
  ["AdsRecommendationBidGuidanceExperimentUtils", "gkx", "justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return r("justknobx")._("5742");
    }
    function s(e, t, n, a, i, l, s) {
      if (e == null || r("justknobx")._("5088")) return !1;
      if (r("gkx")("21423")) return !0;
      var u = o(
        "AdsRecommendationBidGuidanceExperimentUtils",
      ).getBoolMaybeWithBalancePassRate(
        i,
        l,
        r("gkx")("16326"),
        r("gkx")("16328"),
        {
          ad_account_id: e,
          exposure_surface: a,
          recommendation_type: "autobid_to_manual_bid",
          recommendation_details: {
            ad_object_ids: JSON.stringify(t),
            extra_data: JSON.stringify(n),
            recommendation_stage: "mid_flight_recommendation",
            ad_object_level: s != null ? String(s) : null,
          },
        },
      );
      return u
        ? !0
        : l
          ? r("qex")._("1701") === !0
          : (r("qex")._("1828"), r("qex")._("1829") === !0);
    }
    ((l.isAuto2CostRecommendedBidAndBudgetTooltipsEnabled = e),
      (l.getIsInAutobidToManualBidTestGroup = s));
  },
  98,
);
