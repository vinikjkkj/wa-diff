__d(
  "AdsReachFrequencyGraphMetric2SCPVPlugin",
  [
    "fbt",
    "AdsBuyingTypes",
    "AdsCurrencyFormatter",
    "AdsPredictionObjectStore",
    "AdsReachFrequencyBillingEventStrings",
    "AdsReachFrequencyExtraInfoCard.react",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyVideoViewLengthConstraint",
    "emptyFunction",
    "getByPath",
    "react",
    "vulture",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      return e.conversion ? e.budget / e.conversion : 0;
    }
    function d(e, t, n) {
      if (t && t.curve_upper_confidence_range && t.curve_lower_confidence_range)
        if (n) {
          var i = o(
            "AdsReachFrequencyHelper",
          ).getConfidenceRangeValueFromInterpolation(
            r("getByPath")(t, ["curve_lower_confidence_range", "reach"], null),
            r("getByPath")(
              t,
              ["curve_lower_confidence_range", "video_views_2s_lower"],
              null,
            ),
            e.conversionReach,
          );
          return i ? e.budget / i : 0;
        } else {
          var a = o(
            "AdsReachFrequencyHelper",
          ).getConfidenceRangeValueFromInterpolation(
            t.curve_upper_confidence_range.reach,
            t.curve_upper_confidence_range.video_views_2s_upper,
            e.conversionReach,
          );
          return a ? e.budget / a : 0;
        }
      return e.conversion ? e.budget / e.conversion : 0;
    }
    var m = {
        type: "reach_frequency_graph_metrics",
        key: "cpv",
        pivots: {
          contexts: ["rf_core", "planner"],
          isConversionGoal: !0,
          optimizations: [
            r("AdsReachFrequencyVideoViewLengthConstraint").MRC_2S,
          ],
          isCostRelated: !0,
        },
        fromPoint: c,
        isMetricComparable: !0,
        isMetricDesirableOnIncrease: !1,
        isMetricEditable: !1,
        isMetricShownForMidCampaignEditComparison: !0,
        label: o("AdsReachFrequencyBillingEventStrings")
          .COST_PER_TWO_SECOND_VIDEO_VIEW,
        precision: 0,
        shouldShowTotalAudienceByInput: !1,
        renderTooltip: r("emptyFunction").thatReturnsNull,
        getPreviousMetricValue: function (t) {
          var e = r("getByPath")(t, ["accountInfo", "currency"]),
            n = 0;
          if (
            t.originalPredictionID != null &&
            t.originalPredictionID !== "" &&
            t.isMidCampaignEdit === !0
          ) {
            var a = r("AdsPredictionObjectStore").get(t.originalPredictionID);
            if (a.hasValue()) {
              var i = a.getValueEnforcing();
              i.external_impression &&
                (n = (i.external_budget / i.external_impression) * 1e3);
            }
          }
          return o("AdsCurrencyFormatter").formatCurrencyWithNumberDelimiters(
            e,
            n,
          );
        },
        renderInputField: function (t, n, o) {
          return (r("vulture")("isc6wRJQe4vpXX_OZQZK4CDCyQU="), null);
        },
        renderForContext: function (t, n, a, i, l, c, d) {
          var e = a.buying_type === r("AdsBuyingTypes").AUCTION,
            m = e
              ? o("AdsReachFrequencyMetricUtils").getMetricCurrencyRange(
                  c != null ? c * 1e3 : t * 1e3,
                  d != null ? d * 1e3 : t * 1e3,
                  a.currency,
                  l,
                )
              : o("AdsReachFrequencyMetricUtils").getMetricFromPlanCurrency(
                  a.currency,
                  t * 1e3,
                  l,
                ),
            p = o("AdsReachFrequencyMetricUtils").getMetricFromPlanCurrency(
              a.currency,
              t,
              l,
            ),
            _ = o("AdsReachFrequencyMetricUtils").getMetricCurrencyRange(
              c != null ? c : t,
              d != null ? d : t,
              a.currency,
              l,
            ),
            f = o("AdsReachFrequencyMetricUtils").getMetricCurrencyRange(
              c != null ? c * 1e3 : t * 1e3,
              d != null ? d * 1e3 : t * 1e3,
              a.currency,
              l,
              !1,
              100,
            );
          switch (n) {
            case "extra_info":
              return u.jsx(r("AdsReachFrequencyExtraInfoSection.react"), {
                description: s._(/*BTDS*/ ""),
                label: s._(/*BTDS*/ ""),
                value: s._(/*BTDS*/ "", [
                  s._param("Cost per view", e ? _ : p),
                  s._param("Cost per thousand views", m),
                ]),
              });
            case "grid":
              return u.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                isLoading: i,
                metricValue: s._(/*BTDS*/ "", [s._param("Cost per view", p)]),
                metricValueCostPerThousandViews: s._(/*BTDS*/ "", [
                  s._param("Cost per thousand views", m),
                ]),
              });
            case "planner_modal":
              return u.jsx(u.Fragment, { children: e ? _ : p });
            case "version":
              return u.jsx(u.Fragment, { children: e ? f : m });
            default:
              return null;
          }
        },
        renderGrid: function (t, n, o, a, i) {
          return u.jsxs("div", {
            children: [
              u.jsx(r("AdsReachFrequencyGridMetric.react"), {
                isLoading: o,
                metric: "cpv",
                point: t,
                prediction: n,
                previousPoint: i,
                shouldShowMetricsComparison: a,
              }),
              u.jsx(r("AdsReachFrequencyExtraInfoCard.react"), {
                isLoading: o,
                metrics: ["cpv", "cpm"],
                point: t,
                prediction: n,
              }),
            ],
          });
        },
        getConfidenceBoundFromPoint: d,
      },
      p = m;
    l.default = p;
  },
  226,
);
