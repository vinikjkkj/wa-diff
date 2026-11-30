__d(
  "AdsReachFrequencyGraphMetricReachPercentPlugin",
  [
    "AdsAudienceManagerOverviewPlacementsContent.react",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyOptimization",
    "AdsReachFrequencyOptimizationEvents",
    "AdsReachFrequencyReachPercentMetricUtils",
    "AdsTargetingPlacementsUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e, t) {
      return t && t.target_audience_size ? e.reach / t.target_audience_size : 0;
    }
    function c(e, t, n) {
      if (
        t &&
        t.curve_upper_confidence_range &&
        t.curve_lower_confidence_range
      ) {
        var r = o(
          "AdsReachFrequencyHelper",
        ).getConfidenceRangeValueFromInterpolation(
          t.curve_upper_confidence_range.reach,
          n
            ? t.curve_upper_confidence_range.reach_upper
            : t.curve_lower_confidence_range.reach_lower,
          t.is_conversion_goal ? e.conversionReach : e.reach,
        );
        if (r)
          return t && t.target_audience_size ? r / t.target_audience_size : 0;
      }
      return t && t.target_audience_size ? e.reach / t.target_audience_size : 0;
    }
    var d = {
        type: "reach_frequency_graph_metrics",
        key: "reach_percent",
        fromPoint: u,
        pivots: {
          planTypes: [
            "REACH_AND_FREQUENCY",
            "REACH_AND_FREQUENCY_INSERTION_ORDER",
            "REACH_AND_FREQUENCY_INSERTION_ORDER_GENERAL",
          ],
          isConversionGoal: !1,
          enableForReelsTrendingAds: !0,
        },
        isMetricComparable: !1,
        isMetricDesirableOnIncrease: !1,
        isMetricEditable: !0,
        isMetricShownForMidCampaignEditComparison: !1,
        label: o("AdsReachFrequencyOptimization")
          .EFFECTIVE_REACH_PERCENT_METRIC_LABEL.reach_percent,
        precision: 0,
        shouldShowTotalAudienceByInput: !0,
        renderTooltip: function (t) {
          var e = o("AdsTargetingPlacementsUtils").getLabelsFromAPISpec(
            t.targetingSpec || {},
          );
          return e.length === 0
            ? null
            : s.jsx(r("AdsAudienceManagerOverviewPlacementsContent.react"), {
                isReachFrequency: !0,
                placementLabels: e,
              });
        },
        renderForContext: function (t, n, r, a, i, l, s) {
          return o("AdsReachFrequencyReachPercentMetricUtils").renderForContext(
            t,
            n,
            r,
            a,
            l,
            s,
          );
        },
        renderGrid: function (t, n, o, a, i) {
          return s.jsx(r("AdsReachFrequencyGridMetric.react"), {
            isLoading: o,
            metric: "reach_percent",
            point: t,
            prediction: n,
            previousPoint: i,
            shouldShowMetricsComparison: a,
          });
        },
        getPreviousMetricValue: function (t) {
          return o(
            "AdsReachFrequencyReachPercentMetricUtils",
          ).getPreviousMetricValue(t);
        },
        renderInputField: function (t, n, r) {
          return o("AdsReachFrequencyReachPercentMetricUtils").renderInputField(
            t,
            n,
            r,
            "reach_percent",
          );
        },
        toReach: function (t, n, r) {
          return ((r && r.target_audience_size) || 0) * n;
        },
        getNewMetricWhenChangingEvent: function (t) {
          switch (t) {
            case r("AdsReachFrequencyOptimizationEvents").IMPRESSION_10_SECONDS:
            case r("AdsReachFrequencyOptimizationEvents").IMPRESSION_15_SECONDS:
              return "reach_percent";
            default:
              return null;
          }
        },
        getConfidenceBoundFromPoint: c,
      },
      m = d;
    l.default = m;
  },
  98,
);
