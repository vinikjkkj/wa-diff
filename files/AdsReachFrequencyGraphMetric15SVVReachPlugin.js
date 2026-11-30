__d(
  "AdsReachFrequencyGraphMetric15SVVReachPlugin",
  [
    "AdsBuyingTypes",
    "AdsPlannerStoreUtils",
    "AdsReachFrequencyExtraInfoCard.react",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyGraphMetric2SVVReachPlugin",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyNumericInputField.react",
    "AdsReachFrequencyOptimization",
    "AdsReachFrequencyUtils",
    "AdsReachFrequencyVideoViewLengthConstraint",
    "ads-lib-formatters",
    "adsReachFrequencyStateIsBudgetReachInvalid",
    "getByPath",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("ads-lib-formatters").createIntlNumberFormatter(0),
      c = babelHelpers.extends(
        {},
        r("AdsReachFrequencyGraphMetric2SVVReachPlugin"),
        {
          type: "reach_frequency_graph_metrics",
          key: "reach_15s_vv",
          pivots: {
            contexts: ["rf_core", "planner"],
            isConversionGoal: !0,
            optimizations: [
              r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_15S,
            ],
          },
          label: o("AdsReachFrequencyOptimization").COMPLETE_PLAY_CONSTANTS
            .reach_15s_vv.label,
          renderInputField: function (t, n, a, i) {
            var e = o("AdsPlannerStoreUtils").getStatusForTableRow(n, null);
            return s.jsx(r("AdsReachFrequencyNumericInputField.react"), {
              campaignID: t,
              disabled: a.disabled,
              errorMessage: null,
              hasError: r("adsReachFrequencyStateIsBudgetReachInvalid")(n),
              metric: "reach_15s_vv",
              planID: r("getByPath")(i, ["id"], null),
              shouldCorrect: !0,
              status: e.status,
              updateEvent: "change",
              value: o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyEffectiveMetricValue(n, "reach_15s_vv"),
            });
          },
          renderForContext: function (t, n, a, i, l, c, d) {
            var e = a.buying_type === r("AdsBuyingTypes").AUCTION,
              m = function (t) {
                return o("AdsReachFrequencyUtils").abbrevLargeNumber(t, 0);
              },
              p = e
                ? o("AdsReachFrequencyMetricUtils").getMetricRange(
                    Math.min(a.target_audience_size, c != null ? c : t),
                    d != null ? d : t,
                    m,
                  )
                : u(t);
            switch (n) {
              case "extra_info":
                return s.jsx(r("AdsReachFrequencyExtraInfoSection.react"), {
                  description: o("AdsReachFrequencyOptimization")
                    .COMPLETE_PLAY_CONSTANTS.reach_15s_vv.description,
                  label: o("AdsReachFrequencyOptimization")
                    .COMPLETE_PLAY_CONSTANTS.reach_15s_vv.label,
                  value: p,
                });
              case "grid":
                return s.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                  isLoading: i,
                  metricValue: p,
                });
              case "email":
              case "planner_column":
              case "planner_modal":
              case "version":
                return s.jsx(s.Fragment, { children: p });
              default:
                return null;
            }
          },
          renderGrid: function (t, n, o, a, i) {
            return s.jsxs("div", {
              children: [
                s.jsx(r("AdsReachFrequencyGridMetric.react"), {
                  isLoading: o,
                  metric: "reach_15s_vv",
                  point: t,
                  prediction: n,
                  previousPoint: i,
                  shouldShowMetricsComparison: a,
                }),
                s.jsx(r("AdsReachFrequencyExtraInfoCard.react"), {
                  isLoading: o,
                  metrics: ["reach_15s_vv", "reach", "impression"],
                  point: t,
                  prediction: n,
                }),
              ],
            });
          },
          toReach: function (t, n) {
            return o(
              "AdsReachFrequencyMetricUtils",
            ).getReachForVVConversionRelatedMetrics(t, n, "reach_15s_vv");
          },
        },
      ),
      d = c;
    l.default = d;
  },
  98,
);
