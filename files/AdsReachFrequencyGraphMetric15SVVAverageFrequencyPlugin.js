__d(
  "AdsReachFrequencyGraphMetric15SVVAverageFrequencyPlugin",
  [
    "AdsBuyingTypes",
    "AdsReachFrequencyExtraInfoCard.react",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyGraphMetric2SVVAverageFrequencyPlugin",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyOptimization",
    "AdsReachFrequencyVideoViewLengthConstraint",
    "ads-lib-formatters",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("ads-lib-formatters").createIntlNumberFormatter(2),
      c = r("ads-lib-formatters").createIntlNumberFormatter(1),
      d = babelHelpers.extends(
        {},
        r("AdsReachFrequencyGraphMetric2SVVAverageFrequencyPlugin"),
        {
          type: "reach_frequency_graph_metrics",
          key: "average_frequency_15s_vv",
          pivots: {
            contexts: ["rf_core", "planner"],
            isConversionGoal: !0,
            optimizations: [
              r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_15S,
            ],
          },
          label: o("AdsReachFrequencyOptimization").COMPLETE_PLAY_CONSTANTS
            .average_frequency_15s_vv.label,
          renderForContext: function (t, n, a, i, l, d, m) {
            var e;
            switch (
              (a.buying_type === r("AdsBuyingTypes").AUCTION
                ? (e = o("AdsReachFrequencyMetricUtils").getMetricRange(
                    d != null ? d : t,
                    Math.max(m != null ? m : t, 1),
                    c,
                  ))
                : (e = u(t)),
              n)
            ) {
              case "extra_info":
                return s.jsx(r("AdsReachFrequencyExtraInfoSection.react"), {
                  description: o("AdsReachFrequencyOptimization")
                    .COMPLETE_PLAY_CONSTANTS.average_frequency_15s_vv
                    .description,
                  label: o("AdsReachFrequencyOptimization")
                    .COMPLETE_PLAY_CONSTANTS.average_frequency_15s_vv.label,
                  value: e,
                });
              case "grid":
                return s.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                  isLoading: i,
                  metricValue: e,
                });
              case "version":
              case "email":
                return s.jsx(s.Fragment, { children: e });
              default:
                return null;
            }
          },
          renderGrid: function (t, n, o, a, i) {
            return s.jsxs("div", {
              children: [
                s.jsx(r("AdsReachFrequencyGridMetric.react"), {
                  isLoading: o,
                  metric: "average_frequency_15s_vv",
                  point: t,
                  prediction: n,
                  previousPoint: i,
                  shouldShowMetricsComparison: a,
                }),
                s.jsx(r("AdsReachFrequencyExtraInfoCard.react"), {
                  isLoading: o,
                  metrics: ["average_frequency_15s_vv", "average_frequency"],
                  point: t,
                  prediction: n,
                }),
              ],
            });
          },
        },
      ),
      m = d;
    l.default = m;
  },
  98,
);
