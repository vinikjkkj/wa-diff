__d(
  "AdsReachFrequencyGraphMetric2SVVReachPlugin",
  [
    "errorCode",
    "fbt",
    "AdsBuyingTypes",
    "AdsLearnMore.react",
    "AdsPlannerStoreUtils",
    "AdsReachFrequencyErrorValidators",
    "AdsReachFrequencyExtraInfoCard.react",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyGraphMetricsUtils",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyNumericInputField.react",
    "AdsReachFrequencyOptimization",
    "AdsReachFrequencyOptimizationEvents",
    "AdsReachFrequencyUtils",
    "AdsReachFrequencyVideoViewLengthConstraint",
    "AdsUniqueMetricsHelpID",
    "GeoLink.react",
    "ads-lib-formatters",
    "adsReachFrequencyStateGetAllAdsErrors",
    "adsReachFrequencyStateIsBudgetReachInvalid",
    "emptyFunction",
    "getByPath",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = r("ads-lib-formatters").createIntlNumberFormatter(0);
    function m(e) {
      return e.conversionReach;
    }
    function p(e, t, n) {
      return t &&
        t.curve_upper_confidence_range &&
        t.curve_lower_confidence_range
        ? n
          ? o(
              "AdsReachFrequencyHelper",
            ).getConfidenceRangeValueFromInterpolation(
              t.curve_upper_confidence_range.reach,
              t.curve_upper_confidence_range.uniq_video_views_2s_upper,
              e.conversionReach,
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
                ["curve_lower_confidence_range", "uniq_video_views_2s_lower"],
                null,
              ),
              e.conversionReach,
            )
        : e.conversionReach;
    }
    var _ = {
        type: "reach_frequency_graph_metrics",
        key: "reach_2s_vv",
        pivots: {
          isConversionGoal: !0,
          optimizations: [
            r("AdsReachFrequencyVideoViewLengthConstraint").MRC_2S,
          ],
        },
        fromPoint: m,
        isMetricComparable: !0,
        isMetricDesirableOnIncrease: !0,
        isMetricEditable: !0,
        isMetricShownForMidCampaignEditComparison: !0,
        label: o("AdsReachFrequencyOptimization").EFFECTIVE_REACH_METRIC_LABEL
          .reach_2s_vv,
        precision: 0,
        shouldShowTotalAudienceByInput: !1,
        renderTooltip: r("emptyFunction").thatReturnsNull,
        getPreviousMetricValue: o("AdsReachFrequencyGraphMetricsUtils")
          .getReachPreviousMetricValue,
        renderInputField: function (t, n, a, i) {
          var e = o("AdsPlannerStoreUtils").getStatusForTableRow(n, null),
            l = o("AdsReachFrequencyErrorValidators").getErrorMessage(
              [1885814, 1885804],
              r("adsReachFrequencyStateGetAllAdsErrors")(n),
            );
          return c.jsx(r("AdsReachFrequencyNumericInputField.react"), {
            campaignID: t,
            disabled: a.disabled,
            errorMessage: l,
            hasError: r("adsReachFrequencyStateIsBudgetReachInvalid")(n),
            metric: "reach_2s_vv",
            planID: r("getByPath")(i, ["id"], null),
            shouldCorrect: !0,
            status: e.status,
            updateEvent: "change",
            value: o(
              "AdsReachFrequencyMetricUtils",
            ).adsReachFrequencyEffectiveMetricValue(n, "reach_2s_vv"),
          });
        },
        renderForContext: function (t, n, a, i, l, s, m) {
          var e = a.buying_type === r("AdsBuyingTypes").AUCTION,
            p = function (t) {
              return o("AdsReachFrequencyUtils").abbrevLargeNumber(t, 0);
            },
            _ = e
              ? o("AdsReachFrequencyMetricUtils").getMetricRange(
                  Math.min(a.target_audience_size, s != null ? s : t),
                  m != null ? m : t,
                  p,
                )
              : d(t);
          switch (n) {
            case "extra_info":
              return c.jsx(r("AdsReachFrequencyExtraInfoSection.react"), {
                description: c.jsxs(c.Fragment, {
                  children: [
                    u._(/*BTDS*/ "", [
                      u._implicitParam(
                        "=m2",
                        c.jsx(r("GeoLink.react"), {
                          href: o(
                            "AdsUniqueMetricsHelpID",
                          ).getUniqueMetricsHelpURL(),
                          target: "_blank",
                          children: u._(/*BTDS*/ ""),
                        }),
                      ),
                    ]),
                    " ",
                    c.jsx(r("AdsLearnMore.react"), {
                      cmsID: "144013386262607",
                    }),
                  ],
                }),
                label: o("AdsReachFrequencyOptimization")
                  .EFFECTIVE_REACH_METRIC_LABEL.reach_2s_vv,
                value: _,
              });
            case "grid":
              return c.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                isLoading: i,
                metricValue: _,
              });
            case "email":
              return c.jsx(c.Fragment, {
                children: e
                  ? o("AdsReachFrequencyMetricUtils").getMetricRange(
                      Math.min(a.target_audience_size, s != null ? s : t),
                      m != null ? m : t,
                      p,
                    )
                  : o("AdsReachFrequencyUtils").abbrevLargeNumber(t),
              });
            case "planner_column":
            case "planner_modal":
            case "version":
              return c.jsx(c.Fragment, { children: _ });
            default:
              return null;
          }
        },
        renderGrid: function (t, n, o, a, i) {
          return c.jsxs("div", {
            children: [
              c.jsx(r("AdsReachFrequencyGridMetric.react"), {
                isLoading: o,
                metric: "reach_2s_vv",
                point: t,
                prediction: n,
                previousPoint: i,
                shouldShowMetricsComparison: a,
              }),
              c.jsx(r("AdsReachFrequencyExtraInfoCard.react"), {
                isLoading: o,
                metrics: ["reach_2s_vv", "reach", "impression"],
                point: t,
                prediction: n,
              }),
            ],
          });
        },
        toReach: function (t, n) {
          return o(
            "AdsReachFrequencyMetricUtils",
          ).getReachForVVConversionRelatedMetrics(t, n, "reach_2s_vv");
        },
        getNewMetricWhenChangingEvent: function (t) {
          switch (t) {
            case r("AdsReachFrequencyOptimizationEvents").IMPRESSION_10_SECONDS:
            case r("AdsReachFrequencyOptimizationEvents").IMPRESSION_15_SECONDS:
              return "reach";
            case r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_2_SECONDS:
              return "reach_2s_vv";
            case r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_15_SECONDS:
              return "reach_15s_vv";
          }
        },
        getConfidenceBoundFromPoint: p,
      },
      f = _;
    l.default = f;
  },
  226,
);
