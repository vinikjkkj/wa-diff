__d(
  "AdsInsightsAttributionSettingBreakdownUtils",
  [
    "AdsInsightsAttributionSetting",
    "AdsInsightsBreakdowns",
    "AdsInsightsBreakdownsSpec",
    "AdsInsightsField",
    "AdsMgmt2025H2AttributionSettingBreakdownExpUtils",
    "areEqual",
    "firstx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "attribution_setting_breakdown_key",
      u = [
        "1d_ev",
        "1d_view",
        "1d_click",
        "7d_click",
        "skan_view",
        "skan_click",
      ],
      c = [].concat(u, [
        "1d_ev_first_conversion",
        "1d_view_first_conversion",
        "1d_click_first_conversion",
        "7d_click_first_conversion",
      ]),
      d = [
        "1d_click_first_conversion",
        "1d_view_first_conversion",
        "1d_ev_first_conversion",
        "7d_click_first_conversion",
      ],
      m = [
        "1d_click",
        "7d_click",
        "1d_click_1d_ev",
        "1d_view_1d_click",
        "1d_view_1d_click_1d_ev",
        "7d_click_1d_ev",
        "1d_view_7d_click",
        "1d_view_7d_click_1d_ev",
      ],
      p = "first_conversion",
      _ = "other_conversions";
    function f(e, t) {
      var n = e === "FIRST_CONVERSION";
      return n &&
        o(
          "AdsMgmt2025H2AttributionSettingBreakdownExpUtils",
        ).shouldEnableMCOSupportForAttributionBreakdown()
        ? t === "1d_click"
          ? "1d_click_first_conversion"
          : t === "7d_click"
            ? "7d_click_first_conversion"
            : t === "1d_view"
              ? "1d_view_first_conversion"
              : t === "1d_ev"
                ? "1d_ev_first_conversion"
                : t
        : t;
    }
    function g(e) {
      var t = r("firstx")(e),
        n = t[r("AdsInsightsField").ATTRIBUTION_SETTING],
        o = t.conversion_count_setting,
        a = typeof o == "string" ? o : null;
      return m.includes(n)
        ? [
            babelHelpers.extends({}, t, {
              attribution_setting_breakdown_key: f(a, "1d_click"),
            }),
            babelHelpers.extends({}, t, {
              attribution_setting_breakdown_key: f(a, "7d_click"),
            }),
            babelHelpers.extends({}, t, {
              attribution_setting_breakdown_key: f(a, "1d_ev"),
            }),
            babelHelpers.extends({}, t, {
              attribution_setting_breakdown_key: f(a, "1d_view"),
            }),
          ]
        : n === "skan"
          ? [
              babelHelpers.extends({}, t, {
                attribution_setting_breakdown_key: "skan_view",
              }),
              babelHelpers.extends({}, t, {
                attribution_setting_breakdown_key: "skan_click",
              }),
            ]
          : [];
    }
    function h(e) {
      var t = r("firstx")(e),
        n = t[r("AdsInsightsField").ATTRIBUTION_SETTING];
      return m.includes(n)
        ? [
            babelHelpers.extends({}, t, {
              attribution_setting_breakdown_key: p,
            }),
            babelHelpers.extends({}, t, {
              attribution_setting_breakdown_key: _,
            }),
          ]
        : [];
    }
    function y(e) {
      var t = Number(e != null ? e : 0);
      return Number.isInteger(t) ? t : 0;
    }
    function C(e, t) {
      function n() {
        var e = 0;
        return (
          t.X1D_CLICK_FIRST_CONVERSION.getValue() != null &&
            (e += y(t.X1D_CLICK_FIRST_CONVERSION.getValue())),
          t.X1D_VIEW_FIRST_CONVERSION.getValue() != null &&
            (e += y(t.X1D_VIEW_FIRST_CONVERSION.getValue())),
          t.X1D_EVC_FIRST_CONVERSION.getValue() != null &&
            (e += y(t.X1D_EVC_FIRST_CONVERSION.getValue())),
          t.X7D_CLICK_FIRST_CONVERSION.getValue() != null &&
            (e += y(t.X7D_CLICK_FIRST_CONVERSION.getValue())),
          e
        );
      }
      if (e === p) return n() > 0 ? n() : null;
      if (e === _) {
        var r = t.ALL_CONVERSIONS.getValue(),
          o = n();
        if (r != null && o > 0) return y(r) - o;
      }
      return null;
    }
    function b(e) {
      return (
        e.indexOf("cost_per_result") === -1 &&
        (e.indexOf("results") !== -1 || e.indexOf("actions:") !== -1)
      );
    }
    function v(e, t) {
      e: {
        if (e === "1d_click" || e === "1d_click_first_conversion")
          return t.X1D_CLICK.getValue() != null
            ? y(t.X1D_CLICK.getValue())
            : null;
        if (e === "7d_click" || e === "7d_click_first_conversion") {
          var n = t.X7D_CLICK.getValue(),
            r = t.X1D_CLICK.getValue();
          return n != null ? y(n) - y(r) : null;
        }
        if (e === "1d_view" || e === "1d_view_first_conversion") {
          var o = t.X1D_EVC.getValue(),
            a = t.X1D_VIEW.getValue();
          return o != null && a != null ? y(a) - y(o) : a != null ? y(a) : null;
        }
        if (e === "1d_ev" || e === "1d_ev_first_conversion")
          return t.X1D_EVC.getValue() != null ? y(t.X1D_EVC.getValue()) : null;
        if (e === "skan_view")
          return t.SKAN_VIEW.getValue() != null
            ? y(t.SKAN_VIEW.getValue())
            : null;
        if (e === "skan_click") {
          var i = t.SKAN_VIEW.getValue(),
            l = t.SKAN_CLICK.getValue();
          return l != null ? y(l) - y(i) : null;
        }
        return null;
      }
    }
    function S(e) {
      var t = r("AdsInsightsAttributionSetting").cast(e);
      return (
        t != null &&
        [
          "7d_click",
          "1d_view_7d_click",
          "7d_click_1d_ev",
          "1d_view_7d_click_1d_ev",
        ].includes(t)
      );
    }
    function R(e) {
      var t = r("AdsInsightsAttributionSetting").cast(e);
      return (
        t != null &&
        [
          "1d_click",
          "1d_view_1d_click",
          "1d_view_1d_click_1d_ev",
          "1d_click_1d_ev",
        ].includes(t)
      );
    }
    function L(e) {
      var t = r("AdsInsightsAttributionSetting").cast(e);
      return (
        t != null &&
        [
          "1d_view_7d_click",
          "1d_view_7d_click_1d_ev",
          "1d_view_1d_click",
          "1d_view_1d_click_1d_ev",
        ].includes(t)
      );
    }
    function E(e) {
      var t = r("AdsInsightsAttributionSetting").cast(e);
      return (
        t != null &&
        [
          "7d_click_1d_ev",
          "1d_view_7d_click_1d_ev",
          "1d_click_1d_ev",
          "1d_view_1d_click_1d_ev",
        ].includes(t)
      );
    }
    function k(e) {
      var t = r("AdsInsightsAttributionSetting").cast(e);
      return t === "skan";
    }
    function I(e, t, n) {
      return (
        r("justknobx")._("5021") &&
        e !== "unit" &&
        t === "breakdown" &&
        n.some(function (e) {
          return r("AdsInsightsBreakdowns").isAttributionSettingBreakdown(e);
        }) &&
        o(
          "AdsMgmt2025H2AttributionSettingBreakdownExpUtils",
        ).shouldAccountSeeAttributionSettingBreakdownWithoutExposure()
      );
    }
    function T(t, n, a, i, l, s) {
      var u = I(t, n, a);
      return u
        ? (e || (e = r("areEqual")))(a, [
            o("AdsInsightsBreakdownsSpec").AttributionSettingBreakdowns
              .ATTRIBUTION_SETTING,
          ])
          ? i != null
            ? v(t, i)
            : null
          : (e || (e = r("areEqual")))(a, [
                o("AdsInsightsBreakdownsSpec").AttributionSettingBreakdowns
                  .CONVERSION_COUNT,
              ])
            ? l != null
              ? C(t, l)
              : null
            : s
        : s;
    }
    function D(t, n, a, i, l, s) {
      var u = I(t, n, a);
      return u
        ? (e || (e = r("areEqual")))(a, [
            o("AdsInsightsBreakdownsSpec").AttributionSettingBreakdowns
              .ATTRIBUTION_SETTING,
          ])
          ? i != null
            ? v(t, i)
            : s
          : (e || (e = r("areEqual")))(a, [
                o("AdsInsightsBreakdownsSpec").AttributionSettingBreakdowns
                  .CONVERSION_COUNT,
              ]) && l != null
            ? C(t, l)
            : s
        : s;
    }
    ((l.ATTRIBUTION_SETTING_BREAKDOWN_KEY = s),
      (l.ATTRIBUTION_WINDOW_BREAKDOWN_SUPPORTED_ATTRIBUTION_WINDOWS = u),
      (l.ATTRIBUTION_WINDOW_BREAKDOWN_SUPPORTED_ATTRIBUTION_WINDOWS_MCO = c),
      (l.CONVERSION_COUNT_BREAKDOWN_SUPPORTED_ATTRIBUTION_WINDOWS = d),
      (l.FIRST_CONVERSION_BREAKDOWN_KEY = p),
      (l.OTHER_CONVERSIONS_BREAKDOWN_KEY = _),
      (l.getAttributionSettingBreakdownRowKey = f),
      (l.getAttributionSettingBreakdownRows = g),
      (l.getConversionCountBreakdownRows = h),
      (l.getConversionCountBreakdownRowValue = C),
      (l.isColumnSupportAttributionSettingBreakdown = b),
      (l.getAttributionSettingBreakdownRowValue = v),
      (l.isX7DClickAttributionSetting = S),
      (l.isX1DClickAttributionSetting = R),
      (l.isX1DViewAttributionSetting = L),
      (l.isX1DEVCAttributionSetting = E),
      (l.isSKANAttributionSetting = k),
      (l.getAttributionSettingBreakdownPrimaryValue = T),
      (l.getAttributionSettingBreakdownBenchmarkValue = D));
  },
  98,
);
