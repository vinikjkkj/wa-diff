__d(
  "AdsReachFrequencyGraphMetricImpressionPlugin",
  [
    "fbt",
    "AdsBuyingTypes",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyFormatsUtils",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyUtils",
    "ads-lib-formatters",
    "emptyFunction",
    "getByPath",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = r("ads-lib-formatters").createIntlNumberFormatter(0),
      d = function (t) {
        return o("AdsReachFrequencyUtils").abbrevLargeNumber(t, 0);
      };
    function m(e) {
      return e.impression;
    }
    function p(e) {
      var t = Math.ceil(
          (1 - o("AdsReachFrequencyConstants").METRIC_RANGE_MARGIN) * e,
        ),
        n = Math.ceil(
          (1 + o("AdsReachFrequencyConstants").METRIC_RANGE_MARGIN) * e,
        );
      return (
        o("AdsReachFrequencyFormatsUtils").formatLargeNumber(t) +
        " - " +
        o("AdsReachFrequencyFormatsUtils").formatLargeNumber(n)
      );
    }
    function _(e, t, n) {
      return t &&
        t.curve_upper_confidence_range &&
        t.curve_lower_confidence_range
        ? n
          ? o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              t.curve_upper_confidence_range.reach,
              t.curve_upper_confidence_range.impression_upper,
              t.is_conversion_goal ? e.conversionReach : e.reach,
            )
          : o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              r("getByPath")(
                t,
                ["curve_lower_confidence_range", "reach"],
                null,
              ),
              r("getByPath")(
                t,
                ["curve_lower_confidence_range", "impression_lower"],
                null,
              ),
              t.is_conversion_goal ? e.conversionReach : e.reach,
            )
        : e.impression;
    }
    var f = { isVirtual: !0 },
      g = {
        type: "reach_frequency_graph_metrics",
        key: "impression",
        pivots: f,
        fromPoint: m,
        isMetricComparable: !1,
        isMetricDesirableOnIncrease: !1,
        isMetricEditable: !1,
        isMetricShownForMidCampaignEditComparison: !1,
        label: s._(/*BTDS*/ ""),
        precision: 0,
        shouldShowTotalAudienceByInput: !1,
        getPreviousMetricValue: r("emptyFunction").thatReturnsNull,
        renderInputField: r("emptyFunction").thatReturnsNull,
        renderTooltip: function (t) {
          return u.jsx("span", { children: s._(/*BTDS*/ "") });
        },
        renderForContext: function (t, n, a, i, l, m, _) {
          var e = a.buying_type === r("AdsBuyingTypes").AUCTION;
          switch (n) {
            case "extra_info":
              var f = e
                ? o("AdsReachFrequencyMetricUtils").getMetricRange(
                    m != null ? m : t,
                    _ != null ? _ : t,
                    d,
                  )
                : p(t);
              return u.jsx(r("AdsReachFrequencyExtraInfoSection.react"), {
                description: s._(/*BTDS*/ ""),
                label: s._(/*BTDS*/ ""),
                value: f,
              });
            case "grid":
            case "version":
              return e
                ? u.jsx(u.Fragment, {
                    children: o("AdsReachFrequencyMetricUtils").getMetricRange(
                      m != null ? m : t,
                      _ != null ? _ : t,
                      d,
                    ),
                  })
                : u.jsx(u.Fragment, { children: c(t) });
            default:
              return null;
          }
        },
        renderGrid: function (t, n, o, a, i) {
          return u.jsx(r("AdsReachFrequencyGridMetric.react"), {
            isLoading: o,
            metric: "impression",
            point: t,
            prediction: n,
            previousPoint: i,
            shouldShowMetricsComparison: a,
          });
        },
        getConfidenceBoundFromPoint: _,
      },
      h = g;
    l.default = h;
  },
  226,
);
