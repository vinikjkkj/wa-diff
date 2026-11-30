__d(
  "AdsReachFrequencyReachPercentMetricUtils",
  [
    "AdsBuyingTypes",
    "AdsPlannerStoreUtils",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyPercentInputField.react",
    "AdsReachFrequencyReachRatioText.react",
    "AdsReachFrequencyUtils",
    "adsReachFrequencyStateGetMetricInputValue",
    "adsReachFrequencyStateIsBudgetReachInvalid",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e, t, n, a, i, l) {
      var u = o("AdsReachFrequencyUtils").formatPercentage(
          e,
          1,
          o("AdsReachFrequencyConstants").PERCENTAGE_PRECISION,
        ),
        c = function (t) {
          return o("AdsReachFrequencyUtils").formatPercentage(t, 1);
        };
      switch (t) {
        case "raw_value":
          return s.jsx(s.Fragment, { children: u });
        case "planner_modal":
          return n.buying_type === r("AdsBuyingTypes").AUCTION
            ? s.jsx(s.Fragment, {
                children: o("AdsReachFrequencyMetricUtils").getMetricRange(
                  Math.min(i != null ? i : e, 1),
                  l != null ? l : e,
                  c,
                ),
              })
            : s.jsx(s.Fragment, {
                children: o("AdsReachFrequencyUtils").formatPercentage(e, 1),
              });
        case "grid":
          return s.jsx(r("AdsReachFrequencyMetricWithState.react"), {
            isLoading: a,
            metricValue: s.jsx(r("AdsReachFrequencyReachRatioText.react"), {
              audienceSizeLowerBound: n.audience_size_lower_bound,
              audienceSizeUpperBound: n.audience_size_upper_bound,
            }),
          });
        default:
          return null;
      }
    }
    u.displayName = u.name + " [from " + i.id + "]";
    function c(e) {
      return "";
    }
    function d(e, t, n, a) {
      var i = o("AdsPlannerStoreUtils").getStatusForTableRow(t, null);
      return s.jsx(r("AdsReachFrequencyPercentInputField.react"), {
        campaignID: e,
        disabled: n.disabled,
        errorMessage: null,
        hasError: r("adsReachFrequencyStateIsBudgetReachInvalid")(t),
        metric: a,
        planID: null,
        shouldCorrect: !0,
        status: i.status,
        updateEvent: "blur",
        value: r("adsReachFrequencyStateGetMetricInputValue")(t, a),
      });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"),
      (l.renderForContext = u),
      (l.getPreviousMetricValue = c),
      (l.renderInputField = d));
  },
  98,
);
