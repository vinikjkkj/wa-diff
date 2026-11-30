__d(
  "AdsReachFrequencyGraphMetricReachPlugin",
  [
    "errorCode",
    "fbt",
    "AdsBuyingTypes",
    "AdsPlannerStoreUtils",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyErrorValidators",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyFormatsUtils",
    "AdsReachFrequencyGraphMetricsUtils",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyNumericInputField.react",
    "AdsReachFrequencyOptimization",
    "AdsReachFrequencyOptimizationEvents",
    "AdsReachFrequencyUtils",
    "AdsUniqueMetricsHelpID",
    "GeoLink.react",
    "ads-lib-formatters",
    "adsReachFrequencyStateGetAllAdsErrors",
    "adsReachFrequencyStateIsBudgetReachInvalid",
    "getByPath",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = r("ads-lib-formatters").createIntlNumberFormatter(0),
      m = 2e5;
    function p(e) {
      return e.reach;
    }
    function _(e, t, n) {
      if (!t) return e.reach;
      if (t.curve_upper_confidence_range && t.curve_lower_confidence_range) {
        var r = o(
          "AdsReachFrequencyHelper",
        ).getConfidenceRangeValueFromInterpolation(
          t.curve_upper_confidence_range.reach,
          n
            ? t.curve_upper_confidence_range.reach_upper
            : t.curve_lower_confidence_range.reach_lower,
          t.is_conversion_goal ? e.conversionReach : e.reach,
        );
        if (r) return r;
      }
      return e.reach;
    }
    function f(e) {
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
    var g = {
        type: "reach_frequency_graph_metrics",
        key: "reach",
        pivots: {
          isConversionGoal: !1,
          planTypes: [
            "REACH_AND_FREQUENCY",
            "REACH_AND_FREQUENCY_INSERTION_ORDER",
            "REACH_AND_FREQUENCY_INSERTION_ORDER_GENERAL",
          ],
          enableForMetaMomentMaker: !0,
          enableForReelsTrendingAds: !0,
        },
        fromPoint: p,
        isMetricComparable: !0,
        isMetricDesirableOnIncrease: !0,
        isMetricEditable: !0,
        isMetricShownForMidCampaignEditComparison: !0,
        label: o("AdsReachFrequencyOptimization").EFFECTIVE_REACH_METRIC_LABEL
          .reach,
        precision: 0,
        shouldShowTotalAudienceByInput: !1,
        defaultValue: m,
        planCreationInputDescription: u._(/*BTDS*/ ""),
        planCreationInputText: u._(/*BTDS*/ ""),
        getPreviousMetricValue: o("AdsReachFrequencyGraphMetricsUtils")
          .getReachPreviousMetricValue,
        renderTooltip: function (t) {
          return c.jsx("span", {
            children: u._(/*BTDS*/ "", [
              u._implicitParam(
                "=m2",
                c.jsx(r("GeoLink.react"), {
                  href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
                  target: "_blank",
                  children: u._(/*BTDS*/ ""),
                }),
              ),
            ]),
          });
        },
        renderInputField: function (t, n, a, i) {
          var e = o("AdsPlannerStoreUtils").getStatusForTableRow(n, null),
            l = o("AdsReachFrequencyErrorValidators").getErrorMessage(
              [1885755, 1885754, 1885804, 1885814],
              r("adsReachFrequencyStateGetAllAdsErrors")(n),
            );
          return c.jsx(r("AdsReachFrequencyNumericInputField.react"), {
            campaignID: t,
            disabled: a.disabled,
            errorMessage: l,
            hasError: r("adsReachFrequencyStateIsBudgetReachInvalid")(n),
            metric: "reach",
            planID: r("getByPath")(i, ["id"], null),
            shouldCorrect: !0,
            status: e.status,
            testid: void 0,
            updateEvent: "change",
            value: o(
              "AdsReachFrequencyMetricUtils",
            ).adsReachFrequencyEffectiveMetricValue(n, "reach"),
          });
        },
        renderForContext: function (t, n, a, i, l, s, m) {
          var e = d(t),
            p = a.buying_type === r("AdsBuyingTypes").AUCTION,
            _ = function (t) {
              return o("AdsReachFrequencyUtils").abbrevLargeNumber(t, 0);
            };
          switch (n) {
            case "extra_info":
              var g =
                p && s != null && m != null
                  ? o("AdsReachFrequencyMetricUtils").getMetricRange(
                      Math.min(a.target_audience_size, s),
                      m,
                      _,
                    )
                  : f(t);
              return c.jsx(r("AdsReachFrequencyExtraInfoSection.react"), {
                description: u._(/*BTDS*/ "", [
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
                label: u._(/*BTDS*/ ""),
                value: g,
              });
            case "email":
              return c.jsx(c.Fragment, {
                children:
                  p && s != null && m != null
                    ? o("AdsReachFrequencyMetricUtils").getMetricRange(
                        Math.min(a.target_audience_size, s),
                        m,
                        _,
                      )
                    : o("AdsReachFrequencyUtils").abbrevLargeNumber(t),
              });
            case "grid":
              return c.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                isLoading: i,
                metricValue: e,
              });
            case "planner_column":
            case "version":
            case "planner_modal":
              return p && s != null && m != null
                ? c.jsx(c.Fragment, {
                    children: o("AdsReachFrequencyMetricUtils").getMetricRange(
                      Math.min(a.target_audience_size, s),
                      m,
                      _,
                    ),
                  })
                : c.jsx(c.Fragment, { children: e });
            default:
              return null;
          }
        },
        renderGrid: function (t, n, o, a, i) {
          return c.jsx(r("AdsReachFrequencyGridMetric.react"), {
            isLoading: o,
            metric: "reach",
            point: t,
            prediction: n,
            previousPoint: i,
            shouldShowMetricsComparison: a,
          });
        },
        toReach: function (t, n) {
          return n;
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
        getConfidenceBoundFromPoint: _,
      },
      h = g;
    l.default = h;
  },
  226,
);
