__d(
  "AdsInsightsTimeRange",
  [
    "fbt",
    "invariant",
    "AdsInsightsTimeRangeUtils",
    "AdsManager2026H2ExperimentUtils",
    "AdsReportDatePresetType",
    "GeoDateRangePickerDefaultPresets",
    "LocalDate",
    "LocalDateInterval",
    "enumUtils",
    "expectationViolation",
    "filterNulls",
    "isStringNullOrEmpty",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = 37,
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = {
        TODAY: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t, t.addDays(1));
          },
          shouldRenderExplicitRangeLabel: !0,
          text: c,
          value: "today",
        },
        YESTERDAY: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(1), t);
          },
          shouldRenderExplicitRangeLabel: !0,
          text: d,
          value: "yesterday",
        },
        THIS_WEEK: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.startOfWeek(), t.addDays(1));
          },
          shouldRenderExplicitRangeLabel: !0,
          text: m,
          value: "this_week_sun_today",
        },
        LAST_WEEK: {
          calculateInterval: function (t) {
            var e = t.subtractWeeks(1).startOfWeek();
            return new (r("LocalDateInterval"))(e, t.startOfWeek());
          },
          shouldRenderExplicitRangeLabel: !0,
          text: p,
          value: "last_week_sun_sat",
        },
        MAXIMUM: {
          calculateInterval: function (n) {
            var t = n.subtractMonths(e);
            return new (r("LocalDateInterval"))(t, n.addDays(1));
          },
          shouldRenderExplicitRangeLabel: !0,
          text: x,
          value: "maximum",
        },
        LAST_2_DAYS: {
          calculateInterval: function (t) {
            return r("observeRuntimeType")(
              new (r("LocalDateInterval"))(t.subtractDays(1), t.addDays(1)),
              "AdsInsightsTimeRange.DateRangePresets.LAST_2_DAYS.calculateInterval.return",
            );
          },
          shouldRenderExplicitRangeLabel: !0,
          text: _,
          value: "last_2_days",
        },
        LAST_7D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(7), t);
          },
          shouldRenderExplicitRangeLabel: !0,
          text: f,
          value: "last_7d",
        },
        LAST_14D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(14), t);
          },
          shouldRenderExplicitRangeLabel: !0,
          text: g,
          value: "last_14d",
        },
        LAST_28D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(28), t);
          },
          text: h,
          value: "last_28d",
        },
        LAST_30D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(30), t);
          },
          shouldRenderExplicitRangeLabel: !0,
          text: y,
          value: "last_30d",
        },
        LAST_60D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(60), t);
          },
          text: C,
          value: "last_60d",
        },
        LAST_90D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(90), t);
          },
          text: b,
          value: "last_90d",
        },
        LAST_180D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(180), t);
          },
          text: v,
          value: "last_180d",
        },
        LAST_7_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(6),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_7_days",
        },
        LAST_14_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(13),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_14_days",
        },
        LAST_28_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(27),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_28_days",
        },
        LAST_30_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(29),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_30_days",
        },
        LAST_90_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(89),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_90_days",
        },
        LAST_180_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(179),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_180_days",
        },
        LAST_12M: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractMonths(12), t);
          },
          text: S,
          value: "last_12m",
        },
        LAST_24M: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractMonths(24), t);
          },
          text: R,
          value: "last_24m",
        },
        LAST_MONTH: {
          calculateInterval: function (t) {
            var e = t.subtractMonths(1).startOfMonth();
            return new (r("LocalDateInterval"))(e, t.startOfMonth());
          },
          shouldRenderExplicitRangeLabel: !0,
          text: L,
          value: "last_month",
        },
        THIS_MONTH: {
          calculateInterval: function (t) {
            var e = t.startOfMonth();
            return new (r("LocalDateInterval"))(e, t.addDays(1));
          },
          shouldRenderExplicitRangeLabel: !0,
          text: E,
          value: "this_month",
        },
        THIS_QUARTER: {
          calculateInterval: function (t) {
            var e = t.startOfMonth();
            return new (r("LocalDateInterval"))(
              e.addMonths(-(t.month - 1) % 3),
              t.addDays(1),
            );
          },
          text: k,
          value: "this_quarter",
        },
        LAST_QUARTER: {
          calculateInterval: function (t) {
            var e = t.startOfMonth(),
              n = e.addMonths(-(t.month - 1) % 3);
            return new (r("LocalDateInterval"))(n.subtractMonths(3), n);
          },
          text: I,
          value: "last_quarter",
        },
        LAST_3_MONTHS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.startOfMonth().subtractMonths(3),
              t.startOfMonth(),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_3_months",
        },
        THIS_YEAR: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.startOfYear(), t.addDays(1));
          },
          text: T,
          value: "this_year",
        },
        LAST_YEAR: {
          calculateInterval: function (t) {
            var e = t.startOfYear();
            return new (r("LocalDateInterval"))(e.subtractYears(1), e);
          },
          text: D,
          value: "last_year",
        },
      },
      P = {
        TODAY: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t, t.addDays(1));
          },
          text: c,
          value: "today",
        },
        YESTERDAY: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(1), t);
          },
          text: d,
          value: "yesterday",
        },
        THIS_WEEK: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.startOfWeek(), t.addDays(1));
          },
          text: m,
          value: "this_week_sun_today",
        },
        LAST_WEEK: {
          calculateInterval: function (t) {
            var e = t.subtractWeeks(1).startOfWeek();
            return new (r("LocalDateInterval"))(e, t.startOfWeek());
          },
          text: p,
          value: "last_week_sun_sat",
        },
        LAST_2_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(1),
              t.addDays(1),
            );
          },
          text: _,
          value: "last_2_days",
        },
        LAST_7D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(7), t);
          },
          text: f,
          value: "last_7d",
        },
        LAST_14D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(14), t);
          },
          text: g,
          value: "last_14d",
        },
        LAST_28D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(28), t);
          },
          text: h,
          value: "last_28d",
        },
        LAST_30D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(30), t);
          },
          text: y,
          value: "last_30d",
        },
        LAST_7_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(6),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_7_days",
        },
        LAST_14_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(13),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_14_days",
        },
        LAST_28_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(27),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_28_days",
        },
        LAST_30_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(29),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_30_days",
        },
        LAST_90_DAYS: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(
              t.subtractDays(89),
              t.addDays(1),
            );
          },
          text: s._(/*BTDS*/ ""),
          value: "last_90_days",
        },
        LAST_60D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(60), t);
          },
          text: C,
          value: "last_60d",
        },
        LAST_90D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(90), t);
          },
          text: b,
          value: "last_90d",
        },
        LAST_180D: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractDays(180), t);
          },
          text: v,
          value: "last_180d",
        },
        LAST_12M: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractMonths(12), t);
          },
          text: S,
          value: "last_12m",
        },
        LAST_24M: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.subtractMonths(24), t);
          },
          text: R,
          value: "last_24m",
        },
        LAST_MONTH: {
          calculateInterval: function (t) {
            var e = t.subtractMonths(1).startOfMonth();
            return new (r("LocalDateInterval"))(e, t.startOfMonth());
          },
          text: L,
          value: "last_month",
        },
        THIS_MONTH: {
          calculateInterval: function (t) {
            var e = t.startOfMonth();
            return new (r("LocalDateInterval"))(e, t.addDays(1));
          },
          text: E,
          value: "this_month",
        },
        THIS_QUARTER: {
          calculateInterval: function (t) {
            var e = t.startOfMonth();
            return new (r("LocalDateInterval"))(
              e.addMonths(-(t.month - 1) % 3),
              t.addDays(1),
            );
          },
          text: k,
          value: "this_quarter",
        },
        LAST_QUARTER: {
          calculateInterval: function (t) {
            var e = t.startOfMonth(),
              n = e.addMonths(-(t.month - 1) % 3);
            return new (r("LocalDateInterval"))(n.addMonths(-3), n);
          },
          text: I,
          value: "last_quarter",
        },
        THIS_YEAR: {
          calculateInterval: function (t) {
            return new (r("LocalDateInterval"))(t.startOfYear(), t.addDays(1));
          },
          text: T,
          value: "this_year",
        },
        LAST_YEAR: {
          calculateInterval: function (t) {
            var e = t.startOfYear();
            return new (r("LocalDateInterval"))(e.subtractYears(1), e);
          },
          text: D,
          value: "last_year",
        },
        MAXIMUM: {
          calculateInterval: function (n) {
            var t = n.subtractMonths(e);
            return new (r("LocalDateInterval"))(t, n.addDays(1));
          },
          text: x,
          value: "maximum",
        },
      };
    (($.LAST_NQ_2_1 = babelHelpers.extends({}, $.LAST_QUARTER, {
      value: "last_nq_2_1",
    })),
      (P.LAST_NQ_2_1 = babelHelpers.extends({}, P.LAST_QUARTER, {
        value: "last_nq_2_1",
      })));
    var N = new Set(
        Object.keys($)
          .map(function (e) {
            return $[e].value;
          })
          .concat("lifetime"),
      ),
      M = (function () {
        function e(e, t) {
          ((this.interval = e),
            (this.preset =
              t === o("GeoDateRangePickerDefaultPresets").CUSTOM.value
                ? null
                : t));
        }
        ((e.preset = function (n) {
          return new e(
            null,
            n === "last_nq_2_1" &&
              o(
                "AdsManager2026H2ExperimentUtils",
              ).getDatePresetExpansionGroupWithoutExposure() === "calendar"
              ? "last_quarter"
              : n,
          );
        }),
          (e.interval = function (n) {
            return new e(n);
          }));
        var t = e.prototype;
        return (
          (t.isLifetime = function () {
            return this.preset === "lifetime";
          }),
          (t.isMaximum = function () {
            return this.preset === "maximum";
          }),
          (t.isDefault = function () {
            return this.equals(e.default);
          }),
          (t.equals = function (t) {
            return this.interval === t.interval && this.preset === t.preset;
          }),
          (e.equals = function (t, n) {
            return t == null ? t == n : n == null ? !1 : t.equals(n);
          }),
          (t.getValidDatePresetOrNull = function () {
            return r("isStringNullOrEmpty")(this.preset) ? null : this.preset;
          }),
          (t.toString = function () {
            return r("isStringNullOrEmpty")(this.preset)
              ? this.getIntervalString()
              : this.preset;
          }),
          (t.getIntervalString = function () {
            var e = this.interval;
            return (
              e || u(0, 18098),
              e.start.toString() + "_" + e.end.toString()
            );
          }),
          (e.fromString = function (n) {
            var t = o("enumUtils").coerce(n, r("AdsReportDatePresetType"));
            if (t != null) return e.preset(n);
            var a = n.split("_");
            return a.length > 1
              ? e.interval(r("LocalDateInterval").fromStrings(a[0], a[1]))
              : (r("expectationViolation")("fail to convert time range: %s", n),
                e.default);
          }),
          (e.getPresets = function () {
            return N;
          }),
          (e.getAllPresetDefinitions = function () {
            return $;
          }),
          (e.getLifetimePreset = function (t, n, o) {
            return {
              calculateInterval: function () {
                return r("LocalDateInterval").create(
                  r("LocalDate").fromInstant(t / 1e3, o),
                  r("LocalDate")
                    .fromInstant(n / 1e3, o)
                    .addDays(1),
                );
              },
              text: s._(/*BTDS*/ ""),
              value: "lifetime",
              disableComparison: !0,
              disableComparisonMessage: {
                content: s._(/*BTDS*/ ""),
                title: s._(/*BTDS*/ ""),
              },
              shouldRenderExplicitRangeLabel: !0,
            };
          }),
          (e.getDataMaximumPreset = function (t, n, o) {
            return {
              calculateInterval: function () {
                return r("LocalDateInterval").create(
                  r("LocalDate").fromInstant(t / 1e3, o),
                  r("LocalDate")
                    .fromInstant(n / 1e3, o)
                    .addDays(1),
                );
              },
              shouldRenderExplicitRangeLabel: !0,
              text: x,
              value: "data_maximum",
              disableComparison: !0,
              disableComparisonMessage: {
                content: s._(/*BTDS*/ ""),
                title: s._(/*BTDS*/ ""),
              },
            };
          }),
          (e.getMaximumPreset = function (t) {
            return {
              calculateInterval: function (n) {
                return new (r("LocalDateInterval"))(t, n.addDays(1));
              },
              shouldRenderExplicitRangeLabel: !0,
              text: x,
              value: "maximum",
              disableComparison: !0,
              disableComparisonMessage: {
                content: s._(/*BTDS*/ ""),
                title: s._(/*BTDS*/ ""),
              },
            };
          }),
          (e.getSelectablePresetDefinitions = function (t, n, o) {
            return (
              o === void 0 && (o = !1),
              n
                ? [
                    $.TODAY,
                    $.YESTERDAY,
                    $.LAST_7D,
                    $.LAST_14D,
                    $.LAST_28D,
                    $.LAST_30D,
                    $.THIS_WEEK,
                    $.LAST_WEEK,
                    $.THIS_MONTH,
                    $.LAST_MONTH,
                  ]
                : t
                  ? r("filterNulls")([
                      $.TODAY,
                      $.YESTERDAY,
                      $.LAST_7_DAYS,
                      $.LAST_14_DAYS,
                      $.LAST_28_DAYS,
                      $.LAST_30_DAYS,
                      $.THIS_WEEK,
                      $.LAST_WEEK,
                      $.THIS_MONTH,
                      $.LAST_MONTH,
                    ])
                  : r("filterNulls")([
                      $.TODAY,
                      $.YESTERDAY,
                      $.LAST_7_DAYS,
                      $.LAST_14_DAYS,
                      $.LAST_28_DAYS,
                      $.LAST_30_DAYS,
                      o ? $.LAST_90_DAYS : null,
                      o ? $.LAST_180_DAYS : null,
                      $.THIS_MONTH,
                      $.LAST_MONTH,
                    ])
            );
          }),
          (e.getReportBuilderSelectablePresetDefinitions = function () {
            var t = e.getSelectablePresetDefinitions(!0, !0);
            return t.concat([
              $.THIS_QUARTER,
              o(
                "AdsManager2026H2ExperimentUtils",
              ).getDatePresetExpansionGroupWithoutExposure() === "calendar"
                ? $.LAST_QUARTER
                : $.LAST_NQ_2_1,
              $.THIS_YEAR,
              $.LAST_YEAR,
            ]);
          }),
          (e.getReportBuilderPageHeaderSelectablePresetDefinitions =
            function () {
              return [
                P.LAST_7_DAYS,
                P.LAST_14_DAYS,
                P.LAST_30_DAYS,
                P.LAST_90_DAYS,
                P.THIS_MONTH,
                P.THIS_QUARTER,
              ];
            }),
          (e.getGeoSelectablePresetDefinitions = function () {
            return [P.TODAY, P.YESTERDAY].concat(
              this.getMaybeIncludesTodayInsightsSelectablePresetsWithGeo(),
              [
                P.THIS_WEEK,
                P.LAST_WEEK,
                P.THIS_MONTH,
                P.LAST_MONTH,
                P.THIS_QUARTER,
                o(
                  "AdsManager2026H2ExperimentUtils",
                ).getDatePresetExpansionGroupWithoutExposure() === "calendar"
                  ? P.LAST_QUARTER
                  : P.LAST_NQ_2_1,
                P.THIS_YEAR,
                P.LAST_YEAR,
              ],
            );
          }),
          (e.getIncludesTodayInsightsSelectablePresetsWithGeo = function () {
            return [P.LAST_7_DAYS, P.LAST_14_DAYS]
              .concat(r("filterNulls")([P.LAST_28_DAYS]))
              .concat([P.LAST_30_DAYS]);
          }),
          (e.getExcludesTodayInsightsSelectablePresetsWithGeo = function () {
            return [P.LAST_7D, P.LAST_14D]
              .concat(r("filterNulls")([P.LAST_28D]))
              .concat([P.LAST_30D]);
          }),
          (e.getMaybeIncludesTodayInsightsSelectablePresetsWithGeo =
            function () {
              return o(
                "AdsInsightsTimeRangeUtils",
              ).isEligibleForIGFAGraduationDateRangePreset()
                ? this.getIncludesTodayInsightsSelectablePresetsWithGeo()
                : this.getExcludesTodayInsightsSelectablePresetsWithGeo();
            }),
          (e.getInsightsSelectablePresetsWithGeo = function () {
            return [P.TODAY, P.YESTERDAY, P.LAST_2_DAYS].concat(
              this.getMaybeIncludesTodayInsightsSelectablePresetsWithGeo(),
              [P.THIS_WEEK, P.LAST_WEEK, P.THIS_MONTH, P.LAST_MONTH, P.MAXIMUM],
            );
          }),
          (e.getAdsManagerTableAdditionalPresetsWithGeo = function (t) {
            var e = [
                P.LAST_60D,
                P.LAST_90D,
                P.LAST_180D,
                P.LAST_12M,
                P.LAST_24M,
              ],
              n = [P.THIS_QUARTER, P.LAST_QUARTER, P.THIS_YEAR, P.LAST_YEAR];
            return t === "control"
              ? []
              : t === "rolling"
                ? e
                : t === "calendar"
                  ? n
                  : t === void 0
                    ? []
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            t,
                        );
                      })();
          }),
          (e.getAdsManagerTableSelectablePresetsWithGeo = function (t) {
            var e = this.getInsightsSelectablePresetsWithGeo().filter(
              function (e) {
                return e !== P.MAXIMUM;
              },
            );
            return [].concat(
              e,
              this.getAdsManagerTableAdditionalPresetsWithGeo(t),
              [P.MAXIMUM],
            );
          }),
          (e.getAdsManagerPopularPresetsWithGeo = function (t) {
            var e = [P.TODAY, P.YESTERDAY].concat(
              this.getMaybeIncludesTodayInsightsSelectablePresetsWithGeo().slice(
                0,
                1,
              ),
            );
            return t === "control"
              ? []
              : t === "rolling"
                ? [].concat(e, [P.LAST_90D])
                : t === "calendar"
                  ? [].concat(e, [P.LAST_QUARTER])
                  : t === void 0
                    ? []
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            t,
                        );
                      })();
          }),
          (e.getSortedGeoDateRangePresetFromValues = function (n, r) {
            var t = r != null ? r : e.getInsightsSelectablePresetsWithGeo();
            return n
              .map(function (e) {
                return t.find(function (t) {
                  return t.value === e;
                });
              })
              .filter(Boolean)
              .sort(function (e, n) {
                return t.indexOf(e) - t.indexOf(n);
              });
          }),
          (e.isValidPreset = function (t) {
            return N.has(t);
          }),
          (e.getPresetDefinition = function (n) {
            var t = e.getSelectablePresetDefinitions(!1, !0),
              r = t.filter(function (e) {
                return e.value === n;
              });
            return r.length > 0 ? r[0] : null;
          }),
          (e.fromRaw = function (n, o) {
            if (o != null && e.isValidPreset(o)) return e.preset(o);
            if (n != null) {
              var t, a;
              return e.interval(
                r("LocalDateInterval").fromStrings(
                  (t = n.start) != null ? t : "",
                  (a = n.end) != null ? a : "",
                ),
              );
            }
            return null;
          }),
          (e.fromRawOrDefault = function (n, r) {
            var t;
            return (t = e.fromRaw(n, r)) != null ? t : e.default;
          }),
          (e.getDefaultPreset = function (t) {
            return (
              t === void 0 && (t = !1),
              t ? "last_90_days" : "last_30_days"
            );
          }),
          e
        );
      })();
    ((M.default = M.preset(M.getDefaultPreset())),
      (M.lifetime = M.preset("lifetime")),
      (l.default = M));
  },
  226,
);
