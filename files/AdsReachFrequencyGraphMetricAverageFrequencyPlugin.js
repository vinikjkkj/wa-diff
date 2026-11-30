__d(
  "AdsReachFrequencyGraphMetricAverageFrequencyPlugin",
  [
    "fbt",
    "AdsBuyingTypes",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyFrequencyStrings",
    "AdsReachFrequencyGraphMetricsUtils",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsUniqueMetricsHelpID",
    "GeoLink.react",
    "GeoText.react",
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
      d = r("ads-lib-formatters").createIntlNumberFormatter(1),
      m = function () {
        return s._(/*BTDS*/ "", [
          s._implicitParam(
            "=m2",
            u.jsx(r("GeoLink.react"), {
              href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      };
    function p(e) {
      return e.reach ? e.impression / e.reach : 0;
    }
    function _(e, t, n) {
      if (t && t.curve_upper_confidence_range && t.curve_lower_confidence_range)
        if (n) {
          var a = o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              t.curve_upper_confidence_range.reach,
              t.curve_upper_confidence_range.impression_upper,
              e.reach,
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
                ["curve_lower_confidence_range", "reach_lower"],
                null,
              ),
              e.reach,
            );
          return i ? a / i : 0;
        } else {
          var l,
            s = o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              (l = r("getByPath"))(
                t,
                ["curve_lower_confidence_range", "reach"],
                null,
              ),
              l(t, ["curve_lower_confidence_range", "impression_lower"], null),
              e.reach,
            ),
            u = o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              l(t, ["curve_upper_confidence_range", "reach"], null),
              l(t, ["curve_upper_confidence_range", "reach_upper"], null),
              e.reach,
            );
          return u ? s / u : 0;
        }
      return e.reach ? e.impression / e.reach : 0;
    }
    function f(e) {
      var t = Math.max(
          (1 - o("AdsReachFrequencyConstants").METRIC_RANGE_MARGIN) * e,
          1,
        ),
        n = (1 + o("AdsReachFrequencyConstants").METRIC_RANGE_MARGIN) * e,
        r = c(t),
        a = c(n);
      return r === a ? r : r + " - " + a;
    }
    var g = s._(/*BTDS*/ ""),
      h = g,
      y = {
        type: "reach_frequency_graph_metrics",
        key: "average_frequency",
        pivots: {
          contexts: ["rf_core", "planner"],
          isConversionGoal: !1,
          enableForMetaMomentMaker: !0,
          enableForReelsTrendingAds: !0,
        },
        isMetricComparable: !0,
        isMetricDesirableOnIncrease: !0,
        isMetricEditable: !1,
        isMetricShownForMidCampaignEditComparison: !0,
        label: h,
        labelOverride: function (t) {
          var e = t.isReelsTrendingAdsEnabled;
          return e === !0
            ? o("AdsReachFrequencyFrequencyStrings").FREQUENCY_LABEL
            : h;
        },
        precision: 2,
        shouldShowTotalAudienceByInput: !1,
        fromPoint: p,
        getPreviousMetricValue: o("AdsReachFrequencyGraphMetricsUtils")
          .getAverageFrequencyPreviousMetricValue,
        renderInputField: r("emptyFunction").thatReturnsNull,
        renderTooltip: function (t) {
          return u.jsx("span", {
            children: u.jsx(r("GeoText.react"), { children: m() }),
          });
        },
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
                value: f(t),
              });
            case "grid":
              return u.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                isLoading: i,
                metricValue: e,
              });
            case "email":
            case "version":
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
          return u.jsx(r("AdsReachFrequencyGridMetric.react"), {
            isLoading: o,
            metric: "average_frequency",
            point: t,
            prediction: n,
            previousPoint: i,
            shouldShowMetricsComparison: a,
          });
        },
        getConfidenceBoundFromPoint: _,
      },
      C = y;
    l.default = C;
  },
  226,
);
