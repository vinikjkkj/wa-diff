__d(
  "AdsReachFrequencyGraphMetricReachAtTargetFrequencyPlugin",
  [
    "fbt",
    "AdsBrandAdsUnifiedFrequencyDistributionChartUtils",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyMetricWithState.react",
    "GeoTextPairing.react",
    "adsReachFrequencyStateGetFrequencyDistribution",
    "emptyFunction",
    "nullthrows",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = function (t) {
        return 0;
      },
      d = function () {},
      m = function (t, n, r) {
        return 0;
      },
      p = {
        type: "reach_frequency_graph_metrics",
        key: "reach_at_target_frequency",
        pivots: { contexts: ["rf_core", "planner"], isConversionGoal: !1 },
        isMetricComparable: !0,
        isMetricDesirableOnIncrease: !0,
        isMetricEditable: !1,
        isMetricShownForMidCampaignEditComparison: !0,
        label: s._(/*BTDS*/ ""),
        precision: 0,
        shouldShowTotalAudienceByInput: !1,
        fromPoint: c,
        getPreviousMetricValue: d,
        renderInputField: r("emptyFunction").thatReturnsNull,
        renderTooltip: function (t) {
          return u.jsx(r("GeoTextPairing.react"), {
            description: s._(/*BTDS*/ ""),
            heading: s._(/*BTDS*/ ""),
            size: "header3",
          });
        },
        renderForContext: function (t, n, a, i, l, s, c, d, m) {
          var e, p, _, f, g, h;
          if (n !== "grid" || m == null) return null;
          if (d == null || d.isBalancedFrequency === !1)
            return u.jsx(r("AdsReachFrequencyMetricWithState.react"), {
              isLoading: i,
              metricValue: "--",
            });
          var y = r("adsReachFrequencyStateGetFrequencyDistribution")(d),
            C = o(
              "AdsBrandAdsUnifiedFrequencyDistributionChartUtils",
            ).getFrequencyCurve(y, r("nullthrows")(d.reachValue)),
            b = [];
          C.forEach(function (e, t) {
            ((b[t] = {}), (b[t][m] = e.percentage));
          });
          var v =
              (((e =
                d == null || (p = d.endDate) == null
                  ? void 0
                  : p.getUnixTimestampSeconds()) != null
                ? e
                : 0) -
                ((_ =
                  d == null || (f = d.startDate) == null
                    ? void 0
                    : f.getUnixTimestampSeconds()) != null
                  ? _
                  : 0)) /
              (1440 * 60),
            S =
              (((g = d == null ? void 0 : d.targetFrequency) != null ? g : 0) *
                v) /
              ((h = d == null ? void 0 : d.targetFrequencyResetPeriod) != null
                ? h
                : 1),
            R = o(
              "AdsBrandAdsUnifiedFrequencyDistributionChartUtils",
            ).getBinnedFreqDistData(m, S, b),
            L = R[R.length - 2][1];
          return u.jsx(r("AdsReachFrequencyMetricWithState.react"), {
            isLoading: i,
            metricValue: o(
              "AdsBrandAdsUnifiedFrequencyDistributionChartUtils",
            ).getNumericPercentageForDisplay(L),
          });
        },
        renderGrid: function (t, n, o, a, i, l, s, c) {
          return u.jsx(r("AdsReachFrequencyGridMetric.react"), {
            campaignID: c,
            isLoading: o,
            metric: "reach_at_target_frequency",
            point: t,
            prediction: n,
            previousPoint: i,
            shouldShowMetricsComparison: a,
            state: s,
          });
        },
        getConfidenceBoundFromPoint: m,
      },
      _ = p;
    l.default = _;
  },
  226,
);
