__d(
  "AdsReachFrequencyGraphMetricsUtils",
  [
    "fbt",
    "AdsPredictionObjectStore",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyFormatsUtils",
    "AdsReachFrequencyGraphMetricsPlugins",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyOptimizationUtils",
    "AdsReachFrequencyUtils",
    "AdsReachFrequencyVideoViewLengthConstraint",
    "AdsReelsTrendingAdsConstants",
    "AdsShimmerBar.react",
    "ads-lib-formatters",
    "adsReachFrequencyStateGetEvent",
    "adsReachFrequencyStateGetPrediction",
    "adsReachFrequencyStateIsConversionGoal",
    "isTruthy",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = r("ads-lib-formatters").createIntlNumberFormatter(
        o("AdsReachFrequencyConstants").PERCENTAGE_PRECISION,
      ),
      d = [
        "budget",
        "reach_percent",
        "reach",
        "reach_2s_vv",
        "reach_15s_vv",
        "cpm",
        "cpv",
        "average_frequency",
        "average_frequency_2s_vv",
        "average_frequency_15s_vv",
        "reach_at_target_frequency",
        "impression",
      ],
      m = ["reach", "share_of_audience", "average_frequency", "cpm"],
      p = d;
    function _(e) {
      return e.isMetaMomentMaker === !0
        ? m
        : e.isReelsTrendingAdsEnabled === !0
          ? o("AdsReelsTrendingAdsConstants").REACH_FREQUENCY_GRID_METRICS
          : p;
    }
    function f(e, t) {
      return (
        t === void 0 &&
          (t = r("AdsReachFrequencyVideoViewLengthConstraint").VIDEO_VIEW_10S),
        E({ context: "rf_core", isConversionGoal: e, optimization: t })
          .filter(function (e) {
            var t = e.isMetricEditable;
            return t;
          })
          .map(function (e) {
            var t = e.key;
            return t;
          })
      );
    }
    function g(e, t) {
      var n = e.pivots.enableForReelsTrendingAds,
        r = t.isReelsTrendingAdsEnabled;
      return r === !0 ? n === !0 : !0;
    }
    function h(e, t) {
      var n = e.pivots,
        r = n.enableForMetaMomentMaker,
        o = n.isMetaMomentMakerOnly,
        a = t.isMetaMomentMaker;
      return a === !0 ? r === !0 : o !== !0;
    }
    function y(e) {
      var t = e.pivots.isVirtual;
      return !t;
    }
    function C(e, t) {
      var n = e.pivots.contexts,
        r = t.context;
      return r && n ? n.includes(r) : !0;
    }
    function b(e, t) {
      var n = e.pivots.isConversionGoal,
        r = t.isConversionGoal;
      return r !== void 0 && n !== void 0 ? n === r : !0;
    }
    function v(e, t) {
      var n = e.pivots;
      if (t.context === "planner") {
        var r = n.planTypes,
          o = t.planType;
        if (o !== void 0 && r !== void 0) return r.includes(o);
      }
      return !0;
    }
    function S(e, t) {
      if (["rf_core", "planner"].includes(t.context)) {
        var n = e.pivots.optimizations,
          r = t.optimization;
        if (n !== void 0 && r !== void 0) return n.includes(r);
      }
      return !0;
    }
    function R(e, t) {
      if (t.context === "planner") {
        var n = e.pivots.isCostRelated,
          r = t.shouldShowCostRelated;
        return (r && r === n) || !n;
      }
      return !0;
    }
    function L(e, t) {
      return e.isEligible != null ? e.isEligible() : !0;
    }
    function E(e) {
      var t = _(e);
      return r("AdsReachFrequencyGraphMetricsPlugins")
        .getArray()
        .filter(function (e) {
          return y(e);
        })
        .filter(function (t) {
          return C(t, e);
        })
        .filter(function (t) {
          return b(t, e);
        })
        .filter(function (t) {
          return v(t, e);
        })
        .filter(function (t) {
          return S(t, e);
        })
        .filter(function (t) {
          return R(t, e);
        })
        .filter(function (t) {
          return L(t, e);
        })
        .filter(function (t) {
          return g(t, e);
        })
        .filter(function (t) {
          return h(t, e);
        })
        .sort(function (e, n) {
          return t.indexOf(e.key) - t.indexOf(n.key);
        });
    }
    function k(e, t, n, a, i, l, s) {
      var c = o("AdsReachFrequencyMetricUtils").getPoint(t),
        d = r("adsReachFrequencyStateGetPrediction")(t);
      if (n) {
        var m = d || {},
          p = m.is_conversion_goal,
          _ = m.video_view_length_constraint,
          f = r("adsReachFrequencyStateIsConversionGoal")(t),
          g = o("AdsReachFrequencyOptimizationUtils").getOptimizationFromEvent(
            r("adsReachFrequencyStateGetEvent")(t),
          ),
          h = !0;
        return (
          d && p != null && p === f && _ === g && (h = !1),
          e.map(function (e) {
            return {
              label: e.label,
              labelOverride: e.labelOverride,
              tooltip: null,
              value: h
                ? u.jsx("div", {
                    className: "x1sy10c2 x14z9mp xzueoph x18xomjl",
                    children: u.jsx(r("AdsShimmerBar.react"), {}),
                  })
                : e.renderGrid(c, d, !0, !1, i, l, t, s),
            };
          })
        );
      }
      return e.map(function (e) {
        return {
          label: e.label,
          labelOverride: e.labelOverride,
          metricKey: e.key,
          tooltip: e.renderTooltip(t),
          value: e.renderGrid(c, d, !1, a, i, l, t, s),
        };
      });
    }
    function I(e) {
      if (e.originalPredictionID != null && e.originalPredictionID !== "") {
        var t = r("AdsPredictionObjectStore").get(e.originalPredictionID);
        if (t.hasValue()) {
          var n = t.getValueEnforcing();
          return u.jsx("span", {
            children: s._(/*BTDS*/ "", [
              s._param(
                "reach value",
                o("AdsReachFrequencyFormatsUtils").formatLargeNumber(
                  n.external_reach,
                  !1,
                ),
              ),
            ]),
          });
        }
      }
      return u.jsx(r("AdsShimmerBar.react"), {});
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T(e) {
      var t = 0;
      if (e.originalPredictionID != null && e.originalPredictionID !== "") {
        var n = r("AdsPredictionObjectStore").get(e.originalPredictionID);
        if (n.hasValue()) {
          var a = n.getValueEnforcing();
          if (a.external_reach)
            return (
              (t = a.external_reach
                ? a.external_impression / a.external_reach
                : 0),
              u.jsx("div", {
                children: o(
                  "AdsReachFrequencyFormatsUtils",
                ).formatSmallNumberTwoDecimalPlaces(t),
              })
            );
        }
      }
      return u.jsx(r("AdsShimmerBar.react"), {});
    }
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e) {
      var t = Math.max(
          e - o("AdsReachFrequencyConstants").COST_COMPARISON_VVR_MARGIN,
          0,
        ),
        n = Math.min(
          e + o("AdsReachFrequencyConstants").COST_COMPARISON_VVR_MARGIN,
          1,
        ),
        r = c(t * 100),
        a = c(n * 100),
        i = o("AdsReachFrequencyUtils").formatPercentage(
          n * 100,
          100,
          o("AdsReachFrequencyConstants").PERCENTAGE_PRECISION,
        );
      return r === a ? i : r + " - " + i;
    }
    function x(e, t, n, o) {
      var a = r("AdsReachFrequencyGraphMetricsPlugins").get(e),
        i = a.toReach;
      if (i) {
        var l = i(t, n, o);
        return r("isTruthy")(l) ? l : 0;
      }
      return 0;
    }
    ((l.METRICS_ORDER = p),
      (l.getOrderedMetricsKeys = _),
      (l.getAvailableInputKeys = f),
      (l.filterMetaMomentMaker = h),
      (l.getPlugins = E),
      (l.getContentFromState = k),
      (l.getReachPreviousMetricValue = I),
      (l.getAverageFrequencyPreviousMetricValue = T),
      (l.getFormattedVideoViewRateRangeForHoverCard = D),
      (l.toReach = x));
  },
  226,
);
