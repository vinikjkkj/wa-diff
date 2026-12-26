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
    "observeRuntimeType",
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
      (r("observeRuntimeType")(
        t,
        "AdsInsightsTimeRangeUtil.getPresetDateInterval.timeRange",
      ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsTimeRangeUtil.getPresetDateInterval.today",
        ));
      var o = t.getValidDatePresetOrNull();
      return o == null ||
        t.isLifetime() ||
        !r("AdsInsightsTimeRange").isValidPreset(o)
        ? r("observeRuntimeType")(
            null,
            "AdsInsightsTimeRangeUtil.getPresetDateInterval.return",
          )
        : r("observeRuntimeType")(
            e(o, n),
            "AdsInsightsTimeRangeUtil.getPresetDateInterval.return",
          );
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
      if (
        (r("observeRuntimeType")(
          t,
          "AdsInsightsTimeRangeUtil.getPresetDateIntervalInExpansionArms.timeRange",
        ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsTimeRangeUtil.getPresetDateIntervalInExpansionArms.timezoneID",
        ),
        typeof t.getValidDatePresetOrNull != "function")
      )
        return r("observeRuntimeType")(
          null,
          "AdsInsightsTimeRangeUtil.getPresetDateIntervalInExpansionArms.return",
        );
      var o = t.getValidDatePresetOrNull();
      return o == null ||
        t.isLifetime() ||
        !r("AdsInsightsTimeRange").isValidPreset(o) ||
        !p()
        ? r("observeRuntimeType")(
            null,
            "AdsInsightsTimeRangeUtil.getPresetDateIntervalInExpansionArms.return",
          )
        : r("observeRuntimeType")(
            e(o, r("LocalDate").today(n)),
            "AdsInsightsTimeRangeUtil.getPresetDateIntervalInExpansionArms.return",
          );
    }
    function f(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsTimeRangeUtil.toAPIParams.timeRange",
      );
      var t = e.getValidDatePresetOrNull();
      if (t != null)
        return r("observeRuntimeType")(
          { date_preset: t },
          "AdsInsightsTimeRangeUtil.toAPIParams.return",
        );
      var n = e.interval;
      return (
        n || u(0, 18098),
        r("observeRuntimeType")(
          { time_range: g(n) },
          "AdsInsightsTimeRangeUtil.toAPIParams.return",
        )
      );
    }
    function g(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsTimeRangeUtil.intervalToAPIParams.interval",
        ),
        r("observeRuntimeType")(
          {
            since: e.start.toString(),
            until: e.end.subtractDays(1).toString(),
          },
          "AdsInsightsTimeRangeUtil.intervalToAPIParams.return",
        )
      );
    }
    function h(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsTimeRangeUtil.intervalsToAPIParams.intervals",
        ),
        e.length === 0
          ? r("observeRuntimeType")(
              Object.freeze({}),
              "AdsInsightsTimeRangeUtil.intervalsToAPIParams.return",
            )
          : e.length === 1
            ? r("observeRuntimeType")(
                { time_range: g(e[0]) },
                "AdsInsightsTimeRangeUtil.intervalsToAPIParams.return",
              )
            : r("observeRuntimeType")(
                { time_ranges: e.map(g) },
                "AdsInsightsTimeRangeUtil.intervalsToAPIParams.return",
              )
      );
    }
    function y(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsInsightsTimeRangeUtil.getAPIParamsWithDatePreset.apiParams",
      ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsTimeRangeUtil.getAPIParamsWithDatePreset.timeRange",
        ));
      var n = t.getValidDatePresetOrNull();
      return n != null
        ? r("observeRuntimeType")(
            babelHelpers.extends({}, e, { date_preset: n }),
            "AdsInsightsTimeRangeUtil.getAPIParamsWithDatePreset.return",
          )
        : r("observeRuntimeType")(
            e,
            "AdsInsightsTimeRangeUtil.getAPIParamsWithDatePreset.return",
          );
    }
    function C(e, t) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsTimeRangeUtil.toDatePicker.interval",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsTimeRangeUtil.toDatePicker.timezoneID",
        ),
        r("observeRuntimeType")(
          {
            since: 1e3 * e.start.toInstant(t),
            until: 1e3 * e.end.subtractDays(1).toInstant(t),
          },
          "AdsInsightsTimeRangeUtil.toDatePicker.return",
        )
      );
    }
    function b(e, t) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsTimeRangeUtil.toComparisonColumnHeaderInterval.timeRange",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsTimeRangeUtil.toComparisonColumnHeaderInterval.today",
        ),
        e.isLifetime())
      )
        return r("observeRuntimeType")(
          null,
          "AdsInsightsTimeRangeUtil.toComparisonColumnHeaderInterval.return",
        );
      var n = c(e, t);
      return r("observeRuntimeType")(
        r("LocalDateInterval").create(n.start, n.end.subtractDays(1)),
        "AdsInsightsTimeRangeUtil.toComparisonColumnHeaderInterval.return",
      );
    }
    function v(e) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsTimeRangeUtil.getPresetLabel.preset",
        ),
        e === "lifetime")
      )
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsTimeRangeUtil.getPresetLabel.return",
        );
      var t = r("AdsInsightsTimeRange").getAllPresetDefinitions(),
        n = Object.keys(t).map(function (e) {
          return t[e];
        }),
        o = n.find(function (t) {
          return t.value === e;
        });
      return (
        o || u(0, 2762, e),
        r("observeRuntimeType")(
          o.text,
          "AdsInsightsTimeRangeUtil.getPresetLabel.return",
        )
      );
    }
    function S(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsInsightsTimeRangeUtil.toAPIParamsForComparisonSort.timeRange",
      ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsTimeRangeUtil.toAPIParamsForComparisonSort.timezoneID",
        ));
      var n = r("AdsInsightsTimeRange").interval(c(e, r("LocalDate").today(t)));
      return r("observeRuntimeType")(
        f(n),
        "AdsInsightsTimeRangeUtil.toAPIParamsForComparisonSort.return",
      );
    }
    function R(e, t, n) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsTimeRangeUtil.toBenchmarkTimeRangesAPIParams.currentTimeRange",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsTimeRangeUtil.toBenchmarkTimeRangesAPIParams.comparisonTimeRange",
        ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsTimeRangeUtil.toBenchmarkTimeRangesAPIParams.timezoneID",
        ),
        !t)
      )
        return r("observeRuntimeType")(
          {},
          "AdsInsightsTimeRangeUtil.toBenchmarkTimeRangesAPIParams.return",
        );
      n == null &&
        r("expectationViolation")(
          "timezoneID is requried for benchmark time range API with date preset",
        );
      var o = r("LocalDate").today(n == null ? 1 : n),
        a = function (t) {
          var e = c(t, o);
          return g(e);
        };
      return r("observeRuntimeType")(
        {
          comparison_time_ranges: {
            current_range: a(e),
            comparison_range: a(t),
          },
        },
        "AdsInsightsTimeRangeUtil.toBenchmarkTimeRangesAPIParams.return",
      );
    }
    function L(e, t, n) {
      var o;
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsTimeRangeUtil.toCompareTimeRange.timeRange",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsTimeRangeUtil.toCompareTimeRange.timezoneID",
        ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsTimeRangeUtil.toCompareTimeRange.comparePreset",
        ),
        e.preset === "lifetime" || e.preset === "maximum")
      )
        return (
          r("expectationViolation")(
            "Not support doing date comparison for LIFETIME or Maximum",
          ),
          r("observeRuntimeType")(
            null,
            "AdsInsightsTimeRangeUtil.toCompareTimeRange.return",
          )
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
        ? r("observeRuntimeType")(
            null,
            "AdsInsightsTimeRangeUtil.toCompareTimeRange.return",
          )
        : r("observeRuntimeType")(
            r("AdsInsightsTimeRange").interval(l.calculateInterval(i)),
            "AdsInsightsTimeRangeUtil.toCompareTimeRange.return",
          );
    }
    function E(e, t) {
      (r("observeRuntimeType")(
        e,
        "AdsInsightsTimeRangeUtil.isTimeRangeInFuture.timezoneID",
      ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsTimeRangeUtil.isTimeRangeInFuture.timeRange",
        ));
      var n = r("LocalDate").today(e),
        o = n.addDays(1),
        a = c(t, n, function () {
          return r("LocalDateInterval").create(
            r("LocalDate").create(2014, 1, 1),
            o,
          );
        }),
        i = !1;
      return (
        a.start.isAfter(n) && (i = !0),
        r("observeRuntimeType")(
          i,
          "AdsInsightsTimeRangeUtil.isTimeRangeInFuture.return",
        )
      );
    }
    function k(t, n, a) {
      (r("observeRuntimeType")(
        t,
        "AdsInsightsTimeRangeUtil.parseTimeRange.createdTime",
      ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsTimeRangeUtil.parseTimeRange.timeRange",
        ),
        r("observeRuntimeType")(
          a,
          "AdsInsightsTimeRangeUtil.parseTimeRange.timezoneID",
        ));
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
        r("observeRuntimeType")(
          c(n, r("LocalDate").today(a), function () {
            return s;
          }).toTimeInterval(a),
          "AdsInsightsTimeRangeUtil.parseTimeRange.return",
        )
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
