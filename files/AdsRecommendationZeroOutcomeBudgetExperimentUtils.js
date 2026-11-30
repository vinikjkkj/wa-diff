__d(
  "AdsRecommendationZeroOutcomeBudgetExperimentUtils",
  [
    "AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent",
    "AdsGuidanceUnifiedEventsLoggerFalcoEvent",
    "AdsGuidanceUnifiedEventsLoggingUtils",
    "AdsInsightsAttributionWindows",
    "AdsInsightsField",
    "AdsInsightsObjectStatsStore",
    "AdsInsightsObjectStatsUtil",
    "AdsInsightsTimeRange",
    "AdsObjectTypes",
    "AdsRecommendationsExperimentUtils",
    "DateTime",
    "MixedToTypeConversionUtils",
    "Timezone",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a) {
      var i,
        l = e[0];
      if (l == null) return !1;
      var s = t == null ? void 0 : t[0],
        u =
          s === "CAMPAIGN"
            ? r("AdsObjectTypes").CAMPAIGN
            : r("AdsObjectTypes").CAMPAIGN_GROUP,
        c = r("AdsInsightsObjectStatsStore").getGroupsByIDs(
          [l],
          u,
          ["results"],
          r("AdsInsightsTimeRange").preset("lifetime"),
        ),
        d =
          c == null ||
          (i = c.map(function (e) {
            var t = o("AdsInsightsObjectStatsUtil").getResultsFromGroup(
                e,
                "unit",
                r("AdsInsightsField").RESULTS,
                o("AdsInsightsAttributionWindows").getDefault(),
                "INTEGER",
              ),
              n = t.results;
            return o("MixedToTypeConversionUtils").convertMixedToNumber(
              n.value,
            );
          })) == null
            ? void 0
            : i[0],
        m = d != null && d > 0;
      return (
        r("AdsGuidanceUnifiedEventsLoggerFalcoEvent").log(function () {
          return {
            actual_event_time:
              r("DateTime")
                .now(o("Timezone").getEnvironmentTimezoneID())
                .getUnixTimestampSeconds() / 1e3,
            ad_account_id: n != null ? n : "",
            ad_object_ids: [l],
            ad_object_level: String(
              o("AdsGuidanceUnifiedEventsLoggingUtils").convertAdObjectLevel(s),
            ),
            channel: "",
            event: "qualification",
            event_category: "qualification",
            guidance_name: "zero_outcome_budget",
            guidance_type: "mid_flight_recommendation",
            rec_hash: a != null ? a : "",
            referral_source: "",
            surface: "",
            message: JSON.stringify({
              ad_object_id: l,
              results: d,
              has_non_zero_results: m,
            }),
          };
        }),
        m
      );
    }
    function s(e, t, n, a, i, l, s) {
      if (e == null) return !1;
      if (r("gkx")("14015")) return !0;
      if (t !== "guidance_hub_v3" || l === "Basic" || s !== !0) return !1;
      var u = r("justknobx")._("1974"),
        c = null;
      return (
        u
          ? (c = a ? r("qex")._("3509") : r("qex")._("3510"))
          : (c = a ? r("qex")._("509") : r("qex")._("603")),
        a ||
          r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
            function () {
              return {
                ad_account_id: e.account_id,
                experiment: u
                  ? "midflight_zero_outcome_budget_aa_test"
                  : "midflight_zero_outcome_budget_launch_test",
                event: "gen_qe_and_log_exposure",
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(c),
                recommendation_type: "zero_outcome_budget",
                recommendation_stage: "mid_flight_recommendation",
                exposure_surface: t,
                experiment_extra_data: {
                  ad_object_id: n.join(","),
                  ad_object_level: i == null ? void 0 : i.join(","),
                },
              };
            },
          ),
        u ? !1 : c === !0
      );
    }
    function u() {
      var e;
      return (e = r("qex")._("4027")) != null ? e : !1;
    }
    function c(e) {
      return e == null
        ? !1
        : r("justknobx")._("505") && r("justknobx")._("1724");
    }
    function d(e, t, n, a) {
      if (e == null) return !1;
      var i = t ? r("qex")._("5751") : r("qex")._("5752");
      return (
        t ||
          r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
            function () {
              return {
                ad_account_id: e.account_id,
                experiment: "preflight_zero_outcome_budget_improvement",
                event: "gen_qe_and_log_exposure",
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(i),
                recommendation_type: "zero_outcome_budget",
                recommendation_stage: "pre_flight_recommendation",
                experiment_extra_data: {
                  ad_object_id: n.join(","),
                  ad_object_level: a == null ? void 0 : a.join(","),
                },
              };
            },
          ),
        i === !0
      );
    }
    function m(e, t, n, a) {
      if (e == null) return !1;
      var i = t ? r("qex")._("5753") : r("qex")._("5754");
      return (
        t ||
          r("AdsDeliveryIntelligenceGuidanceQeExposureFalcoEvent").log(
            function () {
              return {
                ad_account_id: e.account_id,
                experiment:
                  "preflight_zero_outcome_budget_improvement_high_spend",
                event: "gen_qe_and_log_exposure",
                qe_group: o(
                  "AdsRecommendationsExperimentUtils",
                ).getQEGroupFromCompositeUtilsResult(i),
                recommendation_type: "zero_outcome_budget",
                recommendation_stage: "pre_flight_recommendation",
                experiment_extra_data: {
                  ad_object_id: n.join(","),
                  ad_object_level: a == null ? void 0 : a.join(","),
                },
              };
            },
          ),
        i === !0
      );
    }
    ((l.getHasNonZeroResults = e),
      (l.getIsInMidflightZeroOutcomeBudgetVisibleGroup = s),
      (l.getIsInCTXStatusSwitchZeroOutcomeBudgetVisibleGroup = u),
      (l.getIsInStatusSwitchZeroOutcomeBudgetVisibleGroup = c),
      (l.getIsInZeroOutcomeBudgetImprovementLowSpendGroup = d),
      (l.getIsInZeroOutcomeBudgetImprovementHighSpendGroup = m));
  },
  98,
);
