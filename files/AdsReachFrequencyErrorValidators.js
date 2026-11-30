__d(
  "AdsReachFrequencyErrorValidators",
  [
    "errorCode",
    "errorDesc",
    "AdsCurrencyFormatter",
    "AdsError",
    "AdsInterfacesLogger",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyLoggingConstants",
    "AdsReachFrequencyMetricUtils",
    "AdsReelsTrendingAdsUtils",
    "ads-lib-formatters",
    "adsReachFrequencyStateGetCurrency",
    "adsReachFrequencyStateGetMetricInputValue",
    "adsReachFrequencyStateGetNullableInputField",
    "adsReachFrequencyStateIsConversionGoal",
    "adsReachFrequencyStateIsVideoView15SecondsBuying",
    "adsReachFrequencyStateIsVideoView2SecondsBuying",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = o("ads-lib-formatters").createIntlNumberFormatter(),
      d = o("ads-lib-formatters").createIntlPercentFormatter(2, !0);
    function m(e, t, n) {
      return {
        start_date: r("nullthrows")(e.startDate).format("M j, Y"),
        end_date: r("nullthrows")(e.endDate).format("M j, Y"),
        max_budget: o(
          "AdsCurrencyFormatter",
        ).formatCurrencyWithNumberDelimiters(
          r("adsReachFrequencyStateGetCurrency")(e),
          t,
        ),
        selected_budget: o(
          "AdsCurrencyFormatter",
        ).formatCurrencyWithNumberDelimiters(
          r("adsReachFrequencyStateGetCurrency")(e),
          n,
        ),
      };
    }
    function p(e, t, n) {
      return {
        max_budget: o(
          "AdsCurrencyFormatter",
        ).formatCurrencyWithNumberDelimiters(
          r("adsReachFrequencyStateGetCurrency")(e),
          t,
        ),
        selected_budget: o(
          "AdsCurrencyFormatter",
        ).formatCurrencyWithNumberDelimiters(
          r("adsReachFrequencyStateGetCurrency")(e),
          n,
        ),
      };
    }
    var _ = [
      {
        id: (e = o("AdsReachFrequencyConstants")).ReachFrequencyErrorCodes
          .BUDGET_TOO_SMALL,
        code: 1885432,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !== "budget" ||
            r("adsReachFrequencyStateIsConversionGoal")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(t, "budget"),
            n = o("AdsReachFrequencyMetricUtils").getMinReachPoint(t),
            a =
              o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyMetricValueForPoint(t, "budget", n) || 0;
          return e < a
            ? (r("AdsInterfacesLogger").log({
                eventName: "budget_too_small",
                eventCategory: o("AdsReachFrequencyLoggingConstants")
                  .RF_FRONT_END_ERROR,
                data: { minimum_budget: a, current_budget: e },
              }),
              new (r("AdsError"))(
                1885432,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("min_budget", t.min_budget),
                      e._param("reach", t.reach),
                    ]);
                  },
                  {
                    min_budget: o(
                      "AdsCurrencyFormatter",
                    ).formatCurrencyWithNumberDelimiters(
                      r("adsReachFrequencyStateGetCurrency")(t),
                      a,
                    ),
                    reach: c(n.reach),
                  },
                ),
              ))
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.BUDGET_TOO_LARGE,
        code: 3858331,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !== "budget" ||
            r("adsReachFrequencyStateIsConversionGoal")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(t, "budget"),
            n = o("AdsReachFrequencyMetricUtils").getMaxReachPoint(t),
            a =
              o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyMetricValueForPoint(t, "budget", n) || 0;
          return e > a
            ? (r("AdsInterfacesLogger").log({
                eventName: "budget_too_large",
                eventCategory: o("AdsReachFrequencyLoggingConstants")
                  .RF_FRONT_END_ERROR,
                data: { maximum_budget: a, current_budget: e },
              }),
              o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromFlowState(
                t,
              )
                ? new (r("AdsError"))(
                    3858678,
                    u._(function (e, t) {
                      return e._(/*BTDS*/ "");
                    }, {}),
                  )
                : new (r("AdsError"))(
                    3858331,
                    u._(
                      function (e, t) {
                        return e._(/*BTDS*/ "", [
                          e._param("selected_budget", t.selected_budget),
                          e._param("max_budget", t.max_budget),
                        ]);
                      },
                      babelHelpers.extends({}, p(t, a, e)),
                    ),
                  ))
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.REACH_TOO_SMALL,
        code: 1885754,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !== "reach" ||
            r("adsReachFrequencyStateIsConversionGoal")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(t, "reach"),
            n = o("AdsReachFrequencyMetricUtils").getMinReachPoint(t);
          return e < n.reach
            ? (r("AdsInterfacesLogger").log({
                eventName: "reach_too_small",
                eventCategory: o("AdsReachFrequencyLoggingConstants")
                  .RF_FRONT_END_ERROR,
                data: { minimum_reach: n.reach, current_reach: e },
              }),
              new (r("AdsError"))(
                1885754,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [e._param("min", t.min)]);
                  },
                  { min: c(n.reach) },
                ),
              ))
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.REACH_TOO_LARGE,
        code: 1885755,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !== "reach" ||
            r("adsReachFrequencyStateIsConversionGoal")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(t, "reach"),
            n = o("AdsReachFrequencyMetricUtils").getMaxReachPoint(t);
          return e > n.reach
            ? (r("AdsInterfacesLogger").log({
                eventName: "reach_too_large",
                eventCategory: o("AdsReachFrequencyLoggingConstants")
                  .RF_FRONT_END_ERROR,
                data: { maximum_reach_point: n.reach, current_reach: e },
              }),
              new (r("AdsError"))(
                1885755,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "");
                  },
                  { max: c(n.reach) },
                ),
              ))
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.REACH_PERCENT_TOO_SMALL,
        code: 1885860,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !==
              "reach_percent" ||
            r("adsReachFrequencyStateIsConversionGoal")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(
              t,
              "reach_percent",
            ),
            n = o("AdsReachFrequencyMetricUtils").getMinReachPoint(t),
            a = o(
              "AdsReachFrequencyMetricUtils",
            ).adsReachFrequencyMetricValueForPoint(t, "reach_percent", n);
          return e < a
            ? new (r("AdsError"))(
                1885860,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("minReachPercent", t.minReachPercent),
                    ]);
                  },
                  { minReachPercent: d(a) },
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.REACH_PERCENT_TOO_LARGE,
        code: 1885861,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !==
              "reach_percent" ||
            r("adsReachFrequencyStateIsConversionGoal")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(
              t,
              "reach_percent",
            ),
            n = o("AdsReachFrequencyMetricUtils").getMaxReachPoint(t),
            a = o(
              "AdsReachFrequencyMetricUtils",
            ).adsReachFrequencyMetricValueForPoint(t, "reach_percent", n);
          return e > a
            ? new (r("AdsError"))(
                1885861,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("maxReachPercent", t.maxReachPercent),
                    ]);
                  },
                  { maxReachPercent: d(a) },
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.REACH_2S_VV_TOO_SMALL,
        code: 1885804,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !==
              "reach_2s_vv" ||
            !r("adsReachFrequencyStateIsVideoView2SecondsBuying")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(
              t,
              "reach_2s_vv",
            ),
            n = o("AdsReachFrequencyMetricUtils").getMinVVReachPoint(t);
          return e < n.conversionReach
            ? new (r("AdsError"))(
                1885804,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("min_reach", t.min_reach),
                    ]);
                  },
                  { min_reach: c(n.conversionReach) },
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.REACH_2S_VV_TOO_LARGE,
        code: 1885814,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !==
              "reach_2s_vv" ||
            !r("adsReachFrequencyStateIsVideoView2SecondsBuying")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(
              t,
              "reach_2s_vv",
            ),
            n = o("AdsReachFrequencyMetricUtils").getMaxReachPoint(t),
            a =
              o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyMetricValueForPoint(t, "reach_2s_vv", n) || 0;
          return e > a
            ? new (r("AdsError"))(
                1885814,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("max_reach", t.max_reach),
                    ]);
                  },
                  { max_reach: c(a) },
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.BUDGET_2S_VV_TOO_SMALL,
        code: 1885815,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !== "budget" ||
            !r("adsReachFrequencyStateIsVideoView2SecondsBuying")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(t, "budget"),
            n = o("AdsReachFrequencyMetricUtils").getMinVVReachPoint(t),
            a =
              o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyMetricValueForPoint(t, "budget", n) || 0;
          return e < a
            ? new (r("AdsError"))(
                1885815,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("min_budget", t.min_budget),
                      e._param("min_reach", t.min_reach),
                    ]);
                  },
                  {
                    min_budget: o(
                      "AdsCurrencyFormatter",
                    ).formatCurrencyWithNumberDelimiters(
                      r("adsReachFrequencyStateGetCurrency")(t),
                      a,
                    ),
                    min_reach: c(n.conversionReach),
                  },
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.BUDGET_2S_VV_TOO_LARGE,
        code: 1885818,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !== "budget" ||
            !r("adsReachFrequencyStateIsVideoView2SecondsBuying")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(t, "budget"),
            n = o("AdsReachFrequencyMetricUtils").getMaxReachPoint(t),
            a =
              o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyMetricValueForPoint(t, "budget", n) || 0;
          return e > a
            ? new (r("AdsError"))(
                1885818,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("start_date", t.start_date),
                      e._param("end_date", t.end_date),
                      e._param("selected_budget", t.selected_budget),
                      e._param("max_budget", t.max_budget),
                    ]);
                  },
                  babelHelpers.extends({}, m(t, a, e)),
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.REACH_15S_VV_TOO_SMALL,
        code: 2446040,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !==
              "reach_15s_vv" ||
            !r("adsReachFrequencyStateIsVideoView15SecondsBuying")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(
              t,
              "reach_15s_vv",
            ),
            n = o("AdsReachFrequencyMetricUtils").getMinVVReachPoint(t);
          return e < n.conversionReach
            ? new (r("AdsError"))(
                2446040,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("min_reach", t.min_reach),
                    ]);
                  },
                  { min_reach: c(n.conversionReach) },
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.REACH_15S_VV_TOO_LARGE,
        code: 2446041,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !==
              "reach_15s_vv" ||
            !r("adsReachFrequencyStateIsVideoView15SecondsBuying")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(
              t,
              "reach_15s_vv",
            ),
            n = o("AdsReachFrequencyMetricUtils").getMaxReachPoint(t),
            a =
              o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyMetricValueForPoint(t, "reach_15s_vv", n) || 0;
          return e > a
            ? new (r("AdsError"))(
                2446041,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("max_reach", t.max_reach),
                    ]);
                  },
                  { max_reach: c(a) },
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.BUDGET_15S_VV_TOO_SMALL,
        code: 2446039,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !== "budget" ||
            !r("adsReachFrequencyStateIsVideoView15SecondsBuying")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(t, "budget"),
            n = o("AdsReachFrequencyMetricUtils").getMinVVReachPoint(t),
            a =
              o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyMetricValueForPoint(t, "budget", n) || 0;
          return e < a
            ? new (r("AdsError"))(
                2446039,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("min_budget", t.min_budget),
                      e._param("min_reach", t.min_reach),
                    ]);
                  },
                  {
                    min_budget: o(
                      "AdsCurrencyFormatter",
                    ).formatCurrencyWithNumberDelimiters(
                      r("adsReachFrequencyStateGetCurrency")(t),
                      a,
                    ),
                    min_reach: c(n.conversionReach),
                  },
                ),
              )
            : null;
        },
      },
      {
        id: e.ReachFrequencyErrorCodes.BUDGET_15S_VV_TOO_LARGE,
        code: 2446038,
        getError: function (t) {
          if (
            r("adsReachFrequencyStateGetNullableInputField")(t) !== "budget" ||
            !r("adsReachFrequencyStateIsVideoView15SecondsBuying")(t)
          )
            return null;
          var e = r("adsReachFrequencyStateGetMetricInputValue")(t, "budget"),
            n = o("AdsReachFrequencyMetricUtils").getMaxReachPoint(t),
            a =
              o(
                "AdsReachFrequencyMetricUtils",
              ).adsReachFrequencyMetricValueForPoint(t, "budget", n) || 0;
          return e > a
            ? new (r("AdsError"))(
                2446038,
                u._(
                  function (e, t) {
                    return e._(/*BTDS*/ "", [
                      e._param("start_date", t.start_date),
                      e._param("end_date", t.end_date),
                      e._param("selected_budget", t.selected_budget),
                      e._param("max_budget", t.max_budget),
                    ]);
                  },
                  babelHelpers.extends({}, m(t, a, e)),
                ),
              )
            : null;
        },
      },
    ];
    function f(e, t) {
      var n = _.find(function (e) {
        return e.id === t;
      });
      return n ? n.getError(e) : null;
    }
    function g(e, t) {
      var n = t.filter(function (t) {
        return e.some(function (e) {
          return e === t.key;
        });
      });
      return n && n.length > 0 ? n[0].message : null;
    }
    function h(e) {
      return _.map(function (t) {
        var n = t.getError(e);
        return n
          ? {
              active: !0,
              code: n.key,
              id: t.id,
              message: n.message,
              priority: 1,
            }
          : { active: !1, code: t.code, id: t.id, message: "", priority: 1 };
      });
    }
    ((l.getErrorByID = f), (l.getErrorMessage = g), (l.getErrors = h));
  },
  226,
);
