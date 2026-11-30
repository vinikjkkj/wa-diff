__d(
  "AdsReachFrequencyGraphMetricShareOfAudiencePlugin",
  [
    "fbt",
    "AdsReachFrequencyGridMetric.react",
    "AdsReachFrequencyMetricWithState.react",
    "AdsReachFrequencyUtils",
    "GeoHintText.react",
    "XFBMetaMomentMakerSaturationMode.facebook",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "\n\n",
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ "", [s._param("paragraph_break", c)]),
      p = s._(/*BTDS*/ "", [s._param("paragraph_break", c)]);
    function _(e) {
      var t, n;
      return e == null
        ? 0
        : (t =
              (n = e.audience_size_upper_bound) != null
                ? n
                : e.target_audience_size) != null
          ? t
          : 0;
    }
    function f(e, t) {
      var n = _(t);
      return n > 0 ? e.reach / n : 0;
    }
    var g = {
        type: "reach_frequency_graph_metrics",
        key: "share_of_audience",
        fromPoint: f,
        pivots: {
          contexts: ["rf_core"],
          enableForMetaMomentMaker: !0,
          isMetaMomentMakerOnly: !0,
        },
        isMetricComparable: !1,
        isMetricDesirableOnIncrease: !0,
        isMetricEditable: !1,
        isMetricShownForMidCampaignEditComparison: !1,
        label: s._(/*BTDS*/ ""),
        precision: 0,
        shouldShowTotalAudienceByInput: !1,
        renderTooltip: function (t) {
          var e,
            n =
              (e = t.meta_moment_maker_spec) == null
                ? void 0
                : e.saturation_mode,
            o =
              n != null &&
              r("XFBMetaMomentMakerSaturationMode.facebook").cast(n) === "MAX";
          return u.jsx(r("GeoHintText.react"), {
            heading: d,
            whiteSpace: "pre-line",
            children: o ? p : m,
          });
        },
        getPreviousMetricValue: function () {
          return "";
        },
        renderInputField: function () {
          return null;
        },
        renderForContext: function (t, n, a, i) {
          var e = o("AdsReachFrequencyUtils").formatPercentage(t, 1);
          switch (n) {
            case "grid":
              return u.jsx(r("AdsReachFrequencyMetricWithState.react"), {
                isLoading: i,
                metricValue: e,
              });
            case "raw_value":
            case "planner_modal":
            case "planner_column":
            case "version":
            case "email":
              return u.jsx(u.Fragment, { children: e });
            default:
              return null;
          }
        },
        renderGrid: function (t, n, o, a, i) {
          return u.jsx(r("AdsReachFrequencyGridMetric.react"), {
            isLoading: o,
            metric: "share_of_audience",
            point: t,
            prediction: n,
            previousPoint: i,
            shouldShowMetricsComparison: a,
          });
        },
      },
      h = g;
    l.default = h;
  },
  226,
);
