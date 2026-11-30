__d(
  "AdsReachFrequencyGraphMetric2SVVAverageFrequencyPlugin",
  [
    "fbt",
    "AdsBuyingTypes",
    "AdsReachFrequencyExtraInfoCard.react",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyGraphMetricsUtils",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyVideoViewLengthConstraint",
    "AdsUniqueMetricsHelpID",
    "GeoLink.react",
    "ads-lib-formatters",
    "emptyFunction",
    "getByPath",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = r("ads-lib-formatters").createIntlNumberFormatter(2),
      d = r("ads-lib-formatters").createIntlNumberFormatter(1);
    function m(e) {
      return e.conversionReach ? e.conversion / e.conversionReach : 0;
    }
    function p(e, t, n) {
      if (t && t.curve_upper_confidence_range && t.curve_lower_confidence_range)
        if (n) {
          var a = o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              t.curve_upper_confidence_range.reach,
              t.curve_upper_confidence_range.video_views_2s_upper,
              e.conversionReach,
            ),
            i = o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              r("getByPath")(
                t,
                ["curve_lower_confidence_range", "reach"],
                null,
              ),
              r("getByPath")(
                t,
                ["curve_lower_confidence_range", "uniq_video_views_2s_lower"],
                null,
              ),
              e.conversionReach,
            );
          return i ? a / i : 0;
        } else {
          var l = o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              t.curve_lower_confidence_range.reach,
              t.curve_lower_confidence_range.video_views_2s_lower,
              e.conversionReach,
            ),
            s = o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              r("getByPath")(
                t,
                ["curve_upper_confidence_range", "reach"],
                null,
              ),
              r("getByPath")(
                t,
                ["curve_upper_confidence_range", "uniq_video_views_2s_upper"],
                null,
              ),
              e.conversionReach,
            );
          return s ? l / s : 0;
        }
      return e.conversionReach ? e.conversion / e.conversionReach : 0;
    }
    var _ = {
        type: "reach_frequency_graph_metrics",
        key: "average_frequency_2s_vv",
        pivots: {
          contexts: ["rf_core", "planner"],
          isConversionGoal: !0,
          optimizations: [
            r("AdsReachFrequencyVideoViewLengthConstraint").MRC_2S,
          ],
        },
        isMetricComparable: !0,
        isMetricDesirableOnIncrease: !0,
        isMetricEditable: !1,
        isMetricShownForMidCampaignEditComparison: !0,
        label: s._(/*BTDS*/ ""),
        precision: 2,
        shouldShowTotalAudienceByInput: !1,
        fromPoint: m,
        getPreviousMetricValue: o("AdsReachFrequencyGraphMetricsUtils")
          .getAverageFrequencyPreviousMetricValue,
        renderInputField: r("emptyFunction").thatReturnsNull,
        renderTooltip: r("emptyFunction").thatReturnsNull,
        renderForContext: function (t, n, a, i, l, m, p) {
          var e = c(t);
          switch (n) {
            case "extra_info":
              return u.jsx(r("AdsReachFrequencyExtraInfoSection.react"), {
                description: s._(/*BTDS*/ "", [
                  s._implicitParam(
                    "=m2",
                    u.jsx(r("GeoLink.react"), {
                      href: o(
                        "AdsUniqueMetricsHelpID",
                      ).getUniqueMetricsHelpURL(),
                      target: "_blank",
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ]),
                label: s._(/*BTDS*/ ""),
                value: e,
              });
            case "grid":
              return u.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                isLoading: i,
                metricValue: e,
              });
            case "version":
            case "email":
              return a.buying_type === r("AdsBuyingTypes").AUCTION
                ? u.jsx(u.Fragment, {
                    children: o("AdsReachFrequencyMetricUtils").getMetricRange(
                      m != null ? m : t,
                      Math.max(p != null ? p : t, 1),
                      d,
                    ),
                  })
                : u.jsx(u.Fragment, { children: e });
            default:
              return null;
          }
        },
        renderGrid: function (t, n, o, a, i) {
          return u.jsxs("div", {
            children: [
              u.jsx(r("AdsReachFrequencyGridMetric.react"), {
                isLoading: o,
                metric: "average_frequency_2s_vv",
                point: t,
                prediction: n,
                previousPoint: i,
                shouldShowMetricsComparison: a,
              }),
              u.jsx(r("AdsReachFrequencyExtraInfoCard.react"), {
                isLoading: o,
                metrics: ["average_frequency_2s_vv", "average_frequency"],
                point: t,
                prediction: n,
              }),
            ],
          });
        },
        getConfidenceBoundFromPoint: p,
      },
      f = _;
    l.default = f;
  },
  226,
);
