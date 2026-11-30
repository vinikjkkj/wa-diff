__d(
  "AdsReachFrequencyGraphMetricBudgetPlugin",
  [
    "errorCode",
    "fbt",
    "AdsCurrencyFormatter",
    "AdsPlannerConstants",
    "AdsPlannerCurrencyConverter",
    "AdsPlannerPlanTypeUtils",
    "AdsPlannerStoreUtils",
    "AdsPredictionObjectStore",
    "AdsReachFrequencyBudgetInputField.react",
    "AdsReachFrequencyErrorValidators",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyUtils",
    "AdsReachFrequencyVideoViewLengthConstraint",
    "adsReachFrequencyStateGetAllAdsErrors",
    "adsReachFrequencyStateGetCurrency",
    "adsReachFrequencyStateIsBudgetReachInvalid",
    "emptyFunction",
    "getByPath",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = 5e6;
    function m(e) {
      return e.budget;
    }
    var p = {
        type: "reach_frequency_graph_metrics",
        key: "budget",
        pivots: {
          contexts: ["rf_core", "planner"],
          isCostRelated: !0,
          optimizations: [
            r("AdsReachFrequencyVideoViewLengthConstraint").MRC_2S,
            r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_10S,
            r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_15S,
          ],
          enableForReelsTrendingAds: !0,
        },
        fromPoint: m,
        isMetricComparable: !0,
        isMetricDesirableOnIncrease: !1,
        isMetricEditable: !0,
        isMetricShownForMidCampaignEditComparison: !0,
        label: u._(/*BTDS*/ ""),
        precision: 0,
        shouldShowTotalAudienceByInput: !1,
        defaultValue: d,
        planCreationInputDescription: u._(/*BTDS*/ ""),
        planCreationInputText: u._(/*BTDS*/ ""),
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
              n = i.external_budget;
            }
          }
          return u._(/*BTDS*/ "", [
            u._param(
              "Previous budget value",
              o("AdsCurrencyFormatter").formatCurrencyWithNumberDelimiters(
                e,
                n,
              ),
            ),
          ]);
        },
        renderInputField: function (t, n, a, i) {
          var e = o("AdsPlannerStoreUtils").getStatusForTableRow(n),
            l = e.status,
            s = r("adsReachFrequencyStateGetCurrency")(n),
            u = r("getByPath")(i, ["currency"], s),
            d = o("AdsReachFrequencyMetricUtils").getInputConvertHandler(s, i),
            m = r("adsReachFrequencyStateIsBudgetReachInvalid")(n),
            p = m
              ? o("AdsReachFrequencyErrorValidators").getErrorMessage(
                  [
                    1885432, 1885818, 1885815, 2446038, 2446039, 3858331,
                    3858678,
                  ],
                  r("adsReachFrequencyStateGetAllAdsErrors")(n),
                )
              : null;
          return c.jsx(
            r("AdsReachFrequencyBudgetInputField.react"),
            babelHelpers.extends(
              {
                campaignID: t,
                currency: u,
                disabled: a.disabled,
                errorMessage: p,
                metric: "budget",
                shouldCorrect: !0,
                shouldPredict: l === r("AdsPlannerConstants").STATUS.RESERVED,
                updateEvent: "blur",
                value: o(
                  "AdsReachFrequencyMetricUtils",
                ).adsReachFrequencyEffectiveMetricValue(n, "budget"),
              },
              d,
            ),
          );
        },
        renderForContext: function (t, n, a, i, l) {
          var e = l && l.currency ? l.currency : a.currency,
            s = r("AdsPlannerCurrencyConverter").getInCurrency(
              t,
              a.currency,
              e,
            );
          switch (n) {
            case "email": {
              var u =
                l &&
                o("AdsPlannerPlanTypeUtils").getIsPlanTypeBasedOnTRP(
                  l.plan_type,
                )
                  ? o(
                      "AdsCurrencyFormatter",
                    ).formatCurrencyWithNumberDelimiters(e, s)
                  : o("AdsReachFrequencyUtils").abbreviateCurrency(e, s);
              return c.jsx("span", { children: u });
            }
            case "grid":
              return c.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                isLoading: i,
                metricValue: o(
                  "AdsCurrencyFormatter",
                ).formatCurrencyWithNumberDelimiters(e, s),
              });
            case "planner_column":
            case "version":
            case "planner_modal":
              return c.jsx("span", {
                children: o(
                  "AdsCurrencyFormatter",
                ).formatCurrencyWithNumberDelimiters(e, s),
              });
            default:
              return null;
          }
        },
        toReach: function (t, n) {
          var e = o("AdsReachFrequencyHelper").getClosestPoints(t, n, m);
          if (e) {
            var r = e.left,
              a = e.right,
              i = (n - r.budget) / (a.budget - r.budget);
            return r.reach + (a.reach - r.reach) * i;
          }
          return null;
        },
        renderGrid: function (t, n, o, a, i, l) {
          return c.jsx(r("AdsReachFrequencyGridMetric.react"), {
            isLoading: o,
            metric: "budget",
            planInfo: l,
            point: t,
            prediction: n,
            previousPoint: i,
            shouldShowMetricsComparison: a,
          });
        },
      },
      _ = p;
    l.default = _;
  },
  226,
);
