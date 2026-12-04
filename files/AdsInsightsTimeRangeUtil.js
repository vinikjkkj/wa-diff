__d(
  "AdsInsightsTimeRangeUtil",
  [
    "fbt",
    "invariant",
    "AdsInsightsTimeRange",
    "AdsInterfacesRouter",
    "AdsManager2026H2ExperimentUtils",
    "AdsPEStatsUtils",
    "GeoDateRangeComparePresets",
    "LocalDate",
    "LocalDateInterval",
    "expectationViolation",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e(e, t, n) {
      if (e === "lifetime") return (n || u(0, 2760), n());
      var o = r("AdsInsightsTimeRange").getAllPresetDefinitions(),
        a = Object.keys(o).map(function (e) {
          return o[e];
        }),
        i = a.find(function (t) {
          return t.value === e;
        });
      return (i || u(0, 2761, e), i.calculateInterval(t));
    }
    function c(t, n, o) {
      var a = t.getValidDatePresetOrNull();
      return a != null ? e(a, n, o) : r("nullthrows")(t.interval);
    }
    function d(t, n) {
      var o = t.getValidDatePresetOrNull();
      return o == null ||
        t.isLifetime() ||
        !r("AdsInsightsTimeRange").isValidPreset(o)
        ? null
        : e(o, n);
    }
    function m() {
      var e;
      return (
        ((e = r("AdsInterfacesRouter").getOrNull()) == null
          ? void 0
          : e.getActiveState().tool) === "MANAGE_ADS"
      );
    }
    function p() {
      try {
        if (!m()) return !1;
        var e = o(
          "AdsManager2026H2ExperimentUtils",
        ).getDatePresetExpansionGroupWithoutExposure();
        return e === "rolling" || e === "calendar";
      } catch (e) {
        return (
          o("AdsManager2026H2ExperimentUtils").warnPrefetchReadFailureOnce(
            e,
            "getPresetDateIntervalInExpansionArms",
            "am_date_preset_expansion",
          ),
          !1
        );
      }
    }
    function _(t, n) {
      if (typeof t.getValidDatePresetOrNull != "function") return null;
      var o = t.getValidDatePresetOrNull();
      return o == null ||
        t.isLifetime() ||
        !r("AdsInsightsTimeRange").isValidPreset(o) ||
        !p()
        ? null
        : e(o, r("LocalDate").today(n));
    }
    function f(e) {
      var t = e.getValidDatePresetOrNull();
      if (t != null) return { date_preset: t };
      var n = e.interval;
      return (n || u(0, 18098), { time_range: g(n) });
    }
    function g(e) {
      return {
        since: e.start.toString(),
        until: e.end.subtractDays(1).toString(),
      };
    }
    function h(e) {
      return e.length === 0
        ? Object.freeze({})
        : e.length === 1
          ? { time_range: g(e[0]) }
          : { time_ranges: e.map(g) };
    }
    function y(e, t) {
      var n = t.getValidDatePresetOrNull();
      return n != null ? babelHelpers.extends({}, e, { date_preset: n }) : e;
    }
    function C(e, t) {
      return {
        since: 1e3 * e.start.toInstant(t),
        until: 1e3 * e.end.subtractDays(1).toInstant(t),
      };
    }
    function b(e, t) {
      if (e.isLifetime()) return null;
      var n = c(e, t);
      return r("LocalDateInterval").create(n.start, n.end.subtractDays(1));
    }
    function v(e) {
      if (e === "lifetime") return s._(/*BTDS*/ "");
      var t = r("AdsInsightsTimeRange").getAllPresetDefinitions(),
        n = Object.keys(t).map(function (e) {
          return t[e];
        }),
        o = n.find(function (t) {
          return t.value === e;
        });
      return (o || u(0, 2762, e), o.text);
    }
    function S(e, t) {
      var n = r("AdsInsightsTimeRange").interval(c(e, r("LocalDate").today(t)));
      return f(n);
    }
    function R(e, t, n) {
      if (!t) return {};
      n == null &&
        r("expectationViolation")(
          "timezoneID is requried for benchmark time range API with date preset",
        );
      var o = r("LocalDate").today(n == null ? 1 : n),
        a = function (t) {
          var e = c(t, o);
          return g(e);
        };
      return {
        comparison_time_ranges: { current_range: a(e), comparison_range: a(t) },
      };
    }
    function L(e, t, n) {
      var o;
      if (e.preset === "lifetime" || e.preset === "maximum")
        return (
          r("expectationViolation")(
            "Not support doing date comparison for LIFETIME or Maximum",
          ),
          null
        );
      var a = r("LocalDate").today(t),
        i = c(e, a),
        l =
          ((o = Object.getOwnPropertyDescriptor(
            r("GeoDateRangeComparePresets"),
            n,
          )) == null
            ? void 0
            : o.enumerable) === !0
            ? r("GeoDateRangeComparePresets")[n]
            : null;
      return l == null
        ? null
        : r("AdsInsightsTimeRange").interval(l.calculateInterval(i));
    }
    function E(e, t) {
      var n = r("LocalDate").today(e),
        o = n.addDays(1),
        a = c(t, n, function () {
          return r("LocalDateInterval").create(
            r("LocalDate").create(2014, 1, 1),
            o,
          );
        }),
        i = !1;
      return (a.start.isAfter(n) && (i = !0), i);
    }
    function k(t, n, a) {
      var i = function (t) {
          var e = r("LocalDate").today(a);
          return e.isBefore(t.end)
            ? r("LocalDateInterval").create(t.start, e.addDays(1))
            : t;
        },
        l =
          n.preset === "lifetime"
            ? o("AdsPEStatsUtils").getLifetimeInterval(a, t).getValue()
            : n.preset != null
              ? i(e(n.preset, r("LocalDate").today(a)))
              : null,
        s = n.interval != null ? i(n.interval) : l;
      return (
        s != null || u(0, 79263),
        c(n, r("LocalDate").today(a), function () {
          return s;
        }).toTimeInterval(a)
      );
    }
    ((l.presetToDateInterval = e),
      (l.toDateInterval = c),
      (l.getPresetDateInterval = d),
      (l.getPresetDateIntervalInExpansionArms = _),
      (l.toAPIParams = f),
      (l.intervalToAPIParams = g),
      (l.intervalsToAPIParams = h),
      (l.getAPIParamsWithDatePreset = y),
      (l.toDatePicker = C),
      (l.toComparisonColumnHeaderInterval = b),
      (l.getPresetLabel = v),
      (l.toAPIParamsForComparisonSort = S),
      (l.toBenchmarkTimeRangesAPIParams = R),
      (l.toCompareTimeRange = L),
      (l.isTimeRangeInFuture = E),
      (l.parseTimeRange = k));
  },
  226,
);
