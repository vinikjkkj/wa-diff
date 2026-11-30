__d(
  "AdsRecommendationValueOptimizationGoalExperimentUtils",
  [
    "AdvertiserGuidanceQEProjectStageUtils",
    "gkx",
    "justknobx",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")(
      "AdvertiserGuidanceCompositeQeExposureLoggerFalcoEvent",
    ).__setRef("AdsRecommendationValueOptimizationGoalExperimentUtils");
    function s(e, t, n, a, i, l) {
      var s, u;
      if ((l === void 0 && (l = !1), r("gkx")("10857") || r("gkx")("941")))
        return !0;
      if (e == null || r("justknobx")._("2702")) return !1;
      var c =
          (s =
            i == null ||
            (u = i.runtime_metadata) == null ||
            (u = u.metadata) == null ||
            (u = u.value_optimization_goal_mfr) == null
              ? void 0
              : u.gtm_version) != null
            ? s
            : "gtm1",
        d = c === "gtm4_npvo" || c === "gtm4_pvo",
        m = d
          ? c === "gtm4_npvo"
            ? "value_optimization_goal_mfr_npvo_gtm4"
            : "value_optimization_goal_mfr_pvo_gtm4"
          : "value_optimization_goal_mfr",
        p = !r("gkx")("9125");
      if (a === !1) {
        var _ = d || p ? "test" : "control";
        o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(
          "value_optimization_goal_march_2025_amd",
          {
            ad_account_id: e.account_id,
            qe_group: _,
            exposure_surface: t,
            recommendation_type: m,
          },
        );
      }
      return p === !0;
    }
    function u(e, t, n, a) {
      var i, l;
      if (r("gkx")("10857")) return !0;
      if (r("justknobx")._("3113")) return !1;
      var s =
          (i =
            n == null ||
            (l = n.runtime_metadata) == null ||
            (l = l.metadata) == null ||
            (l = l.value_optimization_goal_mfr) == null
              ? void 0
              : l.gtm_version) != null
            ? i
            : "gtm1",
        u = s === "gtm4_npvo" || s === "gtm4_pvo",
        c = u
          ? s === "gtm4_npvo"
            ? "value_optimization_goal_pcr_npvo_gtm4"
            : "value_optimization_goal_pcr_pvo_gtm4"
          : "value_optimization_goal_pcr",
        d = !r("gkx")("9125");
      return (
        a === !1 &&
          o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(
            "value_optimization_goal_march_2025_amd",
            {
              ad_account_id: e,
              qe_group: d ? "test" : "control",
              exposure_surface: t,
              recommendation_type: c,
            },
          ),
        d === !0
      );
    }
    function c(e, t, n, o) {
      return r("gkx")("10857") || r("gkx")("941")
        ? !0
        : r("justknobx")._("2879") || e == null
          ? !1
          : r("gkx")("18205");
    }
    function d(t, n, a, i) {
      if (
        (a === void 0 && (a = !1),
        i === void 0 && (i = !1),
        r("gkx")("10857") || r("gkx")("941"))
      )
        return !0;
      if (t == null || r("justknobx")._("2424")) return !1;
      var l = n === "gtm4_npvo" || n === "gtm4_pvo",
        s = "value_optimization_goal_duplication_upgrade";
      (a && (s = "value_optimization_goal_duplication_npvo"),
        n === "gtm2" && (s = "value_optimization_goal_mfr_gtm2"),
        n === "gtm4_pvo" && (s = "value_optimization_goal_mfr_gtm4_pvo"),
        n === "gtm4_npvo" && (s = "value_optimization_goal_mfr_gtm4_npvo"));
      var u = !r("gkx")("9125");
      if (i === !1) {
        var c = l || u ? "test" : "control";
        o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(
          "value_optimization_goal_march_2025_amd",
          {
            ad_account_id: t,
            qe_group: c,
            exposure_surface: "duplication_upgrade",
            recommendation_type: s,
          },
        );
      }
      return (
        e.onReady(function (e) {
          e.log(function () {
            return {
              ad_account_id: t,
              experiment_project: "value_optimization_goal_march_2025_amd",
              experiment_batch: "value_optimization_goal_march_2025",
              experiment_stage: "production",
              qe_universe: "ads_os_au_ga_holdout_without_logging",
              unit_type: "ad_account",
              exposure_surface: "duplication_upgrade",
              recommendation_type: s,
              qe_group: u ? "test" : "control",
            };
          });
        }),
        u === !0
      );
    }
    ((l.getIsInMidflightValueOptimizationGoalVisibleGroup = s),
      (l.getIsInPrecreateValueOptimizationGoalVisibleGroup = u),
      (l.getIsInPreflightValueOptimizationGoalVisibleGroup = c),
      (l.getIsInDuplicationUpgradeValueOptimizationGoalVisibleGroup = d));
  },
  98,
);
