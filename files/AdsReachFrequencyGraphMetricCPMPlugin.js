__d(
  "AdsReachFrequencyGraphMetricCPMPlugin",
  [
    "fbt",
    "AdsBuyingTypes",
    "AdsCurrencyFormatter",
    "AdsLearnMoreStrings",
    "AdsPredictionObjectStore",
    "AdsReachFrequencyBillingEventStrings",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyExtraInfoSection.react",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyGuidanceConstants",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "GeoLink.react",
    "getByPath",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      return e.impression ? (1e3 * e.budget) / e.impression : 0;
    }
    function d(e, t, n) {
      var r = Math.ceil(
          (1 - o("AdsReachFrequencyConstants").METRIC_RANGE_MARGIN) * e,
        ),
        a = Math.ceil(
          (1 + o("AdsReachFrequencyConstants").METRIC_RANGE_MARGIN) * e,
        );
      return o("AdsReachFrequencyMetricUtils").getMetricCurrencyRange(
        a,
        r,
        t.currency,
        n,
      );
    }
    function m(e, t, n) {
      if (t && t.curve_upper_confidence_range && t.curve_lower_confidence_range)
        if (n) {
          var i = o(
            "AdsReachFrequencyHelper",
          ).getConfidenceRangeValueFromInterpolation(
            r("getByPath")(t, ["curve_lower_confidence_range", "reach"], null),
            r("getByPath")(
              t,
              ["curve_lower_confidence_range", "impression_lower"],
              null,
            ),
            t.is_conversion_goal ? e.conversionReach : e.reach,
          );
          return i ? (1e3 * e.budget) / i : 0;
        } else {
          var a = o(
            "AdsReachFrequencyHelper",
          ).getConfidenceRangeValueFromInterpolation(
            t.curve_upper_confidence_range.reach,
            t.curve_upper_confidence_range.impression_upper,
            t.is_conversion_goal ? e.conversionReach : e.reach,
          );
          return a ? (1e3 * e.budget) / a : 0;
        }
      return e.impression ? (1e3 * e.budget) / e.impression : 0;
    }
    var p = ["rf_core", "planner"],
      _ = {
        type: "reach_frequency_graph_metrics",
        key: "cpm",
        pivots: {
          contexts: p,
          planTypes: [
            "REACH_AND_FREQUENCY",
            "REACH_AND_FREQUENCY_INSERTION_ORDER",
            "REACH_AND_FREQUENCY_INSERTION_ORDER_GENERAL",
          ],
          isConversionGoal: !1,
          isCostRelated: !0,
          enableForMetaMomentMaker: !0,
          enableForReelsTrendingAds: !0,
        },
        isMetricComparable: !0,
        isMetricDesirableOnIncrease: !1,
        isMetricEditable: !1,
        isMetricShownForMidCampaignEditComparison: !0,
        label: o("AdsReachFrequencyBillingEventStrings").COST_PER_IMPRESSION,
        precision: 0,
        shouldShowTotalAudienceByInput: !1,
        renderTooltip: function (t) {
          return u.jsx("span", {
            children: s._(/*BTDS*/ "", [
              s._param(
                "=learn more",
                u.jsx(r("GeoLink.react"), {
                  href:
                    "/help/" +
                    o("AdsReachFrequencyGuidanceConstants")
                      .HELP_ID_RF_GENERAL_REACH_FREQUENCY,
                  target: "_blank",
                  children: o("AdsLearnMoreStrings").STANDALONE_LEARN_MORE,
                }),
              ),
            ]),
          });
        },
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
          return u.jsx(u.Fragment, {
            children: o(
              "AdsCurrencyFormatter",
            ).formatCurrencyWithNumberDelimiters(e, n),
          });
        },
        fromPoint: c,
        toReach: function (t, n) {
          var e = o("AdsReachFrequencyHelper").getClosestPoints(t, n, c);
          if (e) {
            var r = e.left,
              a = e.right,
              i =
                (0.001 * n * r.impression - r.budget) /
                (a.budget -
                  r.budget -
                  0.001 * n * (a.impression - r.impression));
            return r.reach + (a.reach - r.reach) * i;
          }
          return null;
        },
        renderInputField: function (t, n, r) {
          return null;
        },
        renderForContext: function (t, n, a, i, l, c, m) {
          var e = a.buying_type === r("AdsBuyingTypes").AUCTION,
            p = o("AdsReachFrequencyMetricUtils").getMetricFromPlanCurrency(
              a.currency,
              t,
              l,
            ),
            _ = o("AdsReachFrequencyMetricUtils").getMetricCurrencyRange(
              c != null ? c : t,
              m != null ? m : t,
              a.currency,
              l,
              !1,
              100,
            ),
            f = o("AdsReachFrequencyMetricUtils").getMetricCurrencyRange(
              c != null ? c : t,
              m != null ? m : t,
              a.currency,
              l,
            );
          switch (n) {
            case "extra_info":
              return u.jsx(r("AdsReachFrequencyExtraInfoSection.react"), {
                description: s._(/*BTDS*/ ""),
                label: s._(/*BTDS*/ ""),
                value: e ? f : d(t, a, l),
              });
            case "grid":
              return u.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                isLoading: i,
                metricValue: o(
                  "AdsCurrencyFormatter",
                ).formatCurrencyWithNumberDelimiters(a.currency, t),
              });
            case "planner_modal":
              return u.jsx(u.Fragment, { children: e ? f : p });
            case "email":
            case "version":
              return u.jsx(u.Fragment, { children: e ? _ : p });
            default:
              return null;
          }
        },
        renderGrid: function (t, n, o, a, i, l) {
          return u.jsx(r("AdsReachFrequencyGridMetric.react"), {
            isLoading: o,
            metric: "cpm",
            planInfo: l,
            point: t,
            prediction: n,
            previousPoint: i,
            shouldShowMetricsComparison: a,
          });
        },
        getConfidenceBoundFromPoint: m,
      },
      f = _;
    l.default = f;
  },
  226,
);
