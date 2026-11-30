__d(
  "AdsReachFrequencyMetricUtils",
  [
    "AdsCurrencyFormatter",
    "AdsPlannerCurrencyConverter",
    "AdsPlannerSkipPlanCreationInterpolate",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyGraphMetricsPlugins",
    "AdsReachFrequencyGraphMetricsUtils",
    "AdsReachFrequencyHelper",
    "adsReachFrequencyStateGetInputField",
    "adsReachFrequencyStateGetLastInputField",
    "adsReachFrequencyStateGetMetricInputValue",
    "adsReachFrequencyStateGetMinimumReach",
    "adsReachFrequencyStateGetNullableInputField",
    "adsReachFrequencyStateGetPrediction",
    "adsReachFrequencyStateGetRawCurve",
    "adsReachFrequencyStateIsConversionGoal",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e.rawCurve
        ? o("AdsReachFrequencyHelper").getSelectedCurvePoint(e.rawCurve, t)
        : null;
    }
    function s(t, n) {
      var r = e(t, n);
      return r || o("AdsReachFrequencyConstants").EMPTY_POINT;
    }
    function u(e) {
      return s(e, e.reachValue || 0);
    }
    function c(e) {
      return r("adsReachFrequencyStateIsConversionGoal")(e) ? _(e) : p(e);
    }
    function d(e) {
      var t = r("adsReachFrequencyStateGetInputField")(e),
        n = e.inputValue || 0;
      return m(e, t, n, !1);
    }
    function m(t, n, a, i) {
      if (i) {
        var l = g(t),
          s = C(t, n, l) || 0;
        if (a > s) return l;
        var u = c(t),
          d = C(t, n, u) || 0;
        if (a < d) return u;
      }
      var m = o("AdsReachFrequencyGraphMetricsUtils").toReach(
          n,
          r("adsReachFrequencyStateGetRawCurve")(t),
          a,
          r("adsReachFrequencyStateGetPrediction")(t),
        ),
        p = e(t, m);
      return p || o("AdsReachFrequencyConstants").EMPTY_POINT;
    }
    function p(t) {
      var n = r("adsReachFrequencyStateGetMinimumReach")(t),
        o = e(t, n);
      return o || s(t, r("adsReachFrequencyStateGetRawCurve")(t).reach[0]);
    }
    function _(t) {
      var n = k(t),
        o = y(t, r("adsReachFrequencyStateGetMinimumReach")(t), n, "reach");
      o = Math.max(o, r("adsReachFrequencyStateGetRawCurve")(t).reach[0]);
      var a = e(t, o);
      return (
        a || s(t, r("adsReachFrequencyStateGetRawCurve")(t).conversion_reach[0])
      );
    }
    function f(e) {
      if (e.rawCurve) {
        var t = e.rawCurve.reach;
        return t.length ? t[t.length - 1] : 0;
      }
      return 0;
    }
    function g(e) {
      var t = f(e);
      return s(e, t);
    }
    function h(e, t, n) {
      var o = r("AdsReachFrequencyGraphMetricsPlugins").get(t),
        a = o.toReach;
      if (a) {
        var i = a(
          r("adsReachFrequencyStateGetRawCurve")(e),
          n,
          r("adsReachFrequencyStateGetPrediction")(e),
        );
        return i || 0;
      }
      return 0;
    }
    function y(e, t, n, r) {
      var o = h(e, n, t),
        a = s(e, o);
      return C(e, r, a) || 0;
    }
    function C(e, t, n) {
      var o = r("AdsReachFrequencyGraphMetricsPlugins").get(t),
        a = o.fromPoint;
      return a(n, r("adsReachFrequencyStateGetPrediction")(e));
    }
    function b(e, t, n) {
      if (
        ![
          "conversion_2s_vv",
          "conversion_15s_vv",
          "reach_2s_vv",
          "reach_15s_vv",
        ].includes(n)
      )
        return null;
      var a = r("AdsReachFrequencyGraphMetricsPlugins").get(n),
        i = a.fromPoint,
        l = o("AdsReachFrequencyHelper").getClosestPoints(e, t, i);
      if (l) {
        var s = l.left,
          u = l.right,
          c = i(u) - i(s),
          d = c !== 0 ? (t - i(s)) / c : 0;
        return s.reach + (u.reach - s.reach) * d;
      }
      return null;
    }
    function v(e, t) {
      t === void 0 && (t = !1);
      var n = r("AdsReachFrequencyGraphMetricsPlugins").get(e);
      return t && n.labelOverride != null
        ? n.labelOverride({ isReelsTrendingAdsEnabled: t })
        : r("AdsReachFrequencyGraphMetricsPlugins").get(e).label;
    }
    function S(e) {
      return r("AdsReachFrequencyGraphMetricsPlugins").get(e).precision;
    }
    function R(e, t) {
      return C(e, t, u(e));
    }
    function L(e, t) {
      var n = r("adsReachFrequencyStateGetNullableInputField")(e);
      if (n === t)
        return D(r("adsReachFrequencyStateGetMetricInputValue")(e, t));
      var o = R(e, t);
      return S(t) === 0 ? D(o) : o;
    }
    function E(e) {
      return {
        averageFrequencyMetric: "average_frequency",
        budgetMetric: "budget",
        costMetric: "cpm",
        reachMetric: "reach",
        reachPercentMetric: "reach_percent",
        resultMetric: "impression",
      };
    }
    function k(e) {
      var t = E(e),
        n = t.reachMetric;
      return n;
    }
    function I(e) {
      var t = u(e);
      return r("adsReachFrequencyStateIsConversionGoal")(e)
        ? t.conversionReach
        : t.reach;
    }
    function T(e) {
      var t = r("adsReachFrequencyStateGetLastInputField")(e);
      if (!t) return r("AdsPlannerSkipPlanCreationInterpolate");
      var n = e.inputValue || 0;
      return n
        ? { interpolateMode: "interpolate", metric: t, value: n }
        : r("AdsPlannerSkipPlanCreationInterpolate");
    }
    function D(e) {
      return Math.round(e);
    }
    function x(e, t) {
      var n = r("AdsReachFrequencyGraphMetricsPlugins").get(e),
        o = n.getNewMetricWhenChangingEvent;
      return o ? o(t) : null;
    }
    function $(e, t, n) {
      var r = n(e),
        o = n(t);
      return o === r ? o : o + " - " + r;
    }
    function P(e, t, n, a, i) {
      return (
        a === void 0 && (a = !0),
        i === void 0 && (i = ""),
        n && n.currency
          ? i +
            o("AdsCurrencyFormatter").formatCurrencyWithNumberDelimiters(
              n.currency,
              r("AdsPlannerCurrencyConverter").getInCurrency(t, e, n.currency),
              a,
            )
          : i +
            o("AdsCurrencyFormatter").formatCurrencyWithNumberDelimiters(
              e,
              t,
              a,
            )
      );
    }
    function N(e, t, n, r, o, a) {
      return (
        o === void 0 && (o = !0),
        a && e < a
          ? P(n, a, r, o, "< ")
          : t === e
            ? P(n, e, r)
            : P(n, t, r, o) + " - " + P(n, e, r, o)
      );
    }
    function M(e, t) {
      if (!t || !t.currency) return {};
      var n = t.currency;
      return {
        convertAfter: function (o) {
          return r("AdsPlannerCurrencyConverter").getInCurrency(o, n, e);
        },
        convertBefore: function (o) {
          return r("AdsPlannerCurrencyConverter").getInCurrency(o, e, n);
        },
      };
    }
    ((l.getPoint = u),
      (l.getMinimumRequiredReachPoint = c),
      (l.getAdjustedBudgetReachCurvePoint = d),
      (l.getClampMetricValue = m),
      (l.getMinReachPoint = p),
      (l.getMinVVReachPoint = _),
      (l.getMaxReachPoint = g),
      (l.toMetric = y),
      (l.adsReachFrequencyMetricValueForPoint = C),
      (l.getReachForVVConversionRelatedMetrics = b),
      (l.getLabel = v),
      (l.adsReachFrequencyMetricValue = R),
      (l.adsReachFrequencyEffectiveMetricValue = L),
      (l.getMetricSet = E),
      (l.getEffectiveReachMetric = k),
      (l.getEffectiveReach = I),
      (l.interpolateToLastPoint = T),
      (l.toInt = D),
      (l.getNewMetric = x),
      (l.getMetricRange = $),
      (l.getMetricFromPlanCurrency = P),
      (l.getMetricCurrencyRange = N),
      (l.getInputConvertHandler = M));
  },
  98,
);
