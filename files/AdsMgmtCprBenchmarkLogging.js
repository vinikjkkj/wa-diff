__d(
  "AdsMgmtCprBenchmarkLogging",
  ["AdsObjectTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        DISMISS: "cpr_percentile_dismiss",
        HOVER_CARD: "cpr_percentile_hover_card",
        SUB_COLUMN: "cpr_benchmark_sub_column",
        PEER_COHORT_EXPLAINER: "cpr_peer_cohort_explainer",
        PERCENTILE_EXPLAINER: "cpr_percentile_explainer",
        PILL: "cpr_percentile_pill",
        RECS: "cpr_percentile_recs",
        SIDE_PANEL_RECS: "frontier_side_panel_recs",
      },
      s = {
        DISMISS: "video_benchmark_dismiss",
        HOVER_CARD: "video_benchmark_hover_card",
        PILL: "video_benchmark_pill",
        RECOMMENDATION: "video_benchmark_recommendation",
        RECS: "video_benchmark_recs",
        RECS_ERROR: "video_benchmark_recs_error",
        SIDE_PANEL: "video_benchmark_side_panel",
        SIDE_PANEL_RECOMMENDATION: "video_benchmark_side_panel_recommendation",
        SIDE_PANEL_RECS: "video_benchmark_side_panel_recs",
        SIDE_PANEL_RECS_ERROR: "video_benchmark_side_panel_recs_error",
        SUMMARY_TILE: "video_benchmark_summary_tile",
      },
      u = "performance_intelligence",
      c = "performance_frontier",
      d = "video_benchmark";
    function m(e, t) {
      var n = e.bucket,
        o = e.metric,
        a = e.objectID,
        i = e.objectType,
        l = e.piFeature;
      return babelHelpers.extends(
        {},
        i === r("AdsObjectTypes").CAMPAIGN && a != null
          ? { adset_ids: String(a) }
          : null,
        {
          bucket: n != null ? n : "",
          engagement: t ? "true" : "false",
          metric: o != null ? o : "cost_per_result",
          object_id: String(a != null ? a : ""),
          pi_feature: l != null ? l : c,
          product_area: u,
        },
      );
    }
    function p(e) {
      return {
        metadata: m(e, !1),
        uiEventMetadata: { click: m(e, !0), mouseover: m(e, !0) },
      };
    }
    ((l.CPR_BENCHMARK_SURFACES = e),
      (l.VIDEO_BENCHMARK_SURFACES = s),
      (l.PERFORMANCE_INTELLIGENCE_PRODUCT_AREA = u),
      (l.VIDEO_BENCHMARK_FEATURE = d),
      (l.getCprBenchmarkLoggingProps = p));
  },
  98,
);
