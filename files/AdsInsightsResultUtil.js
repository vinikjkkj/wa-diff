__d(
  "AdsInsightsResultUtil",
  [
    "fbt",
    "AdsAPIObjectives",
    "AdsDDAStrings",
    "AdsInsightsAttributionWindowUtil",
    "AdsInsightsAttributionWindows",
    "AdsInsightsMCMEConversions",
    "AdsInsightsUnits",
    "AdsMultiDestinationReportingUtils",
    "GeoLink.react",
    "areEqual",
    "intlList",
    "isEmpty",
    "observeRuntimeType",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = /^(?:offsite_conversion|app_custom_event)\.custom\.(.*)$/,
      p = /^(?:[^:]*:)?omni_custom_conversion\.custom\.(\d+(?:\.\d+)+)$/,
      _ = {};
    function f(e) {
      return "omni_conversion_name_" + e;
    }
    var g = (function () {
        function e(e) {
          this.unit = e;
        }
        var t = e.prototype;
        return (
          (t.getPluralUnitLabel = function () {
            return o("AdsInsightsUnits").getLabelOrNull(this.unit, !0);
          }),
          (t.getSingleUnitLabel = function () {
            return o("AdsInsightsUnits").getLabelOrNull(this.unit, !1);
          }),
          (t.getResultsUnitLabel = function (t) {
            return Number.isFinite(t) && t > 1
              ? this.getPluralUnitLabel()
              : this.getSingleUnitLabel();
          }),
          (t.getResultValuesUnitLabel = function (t) {
            var e = o("AdsInsightsUnits").getValueLabelOrNull(this.unit);
            if (e != null && e !== "") return e;
            if (Number.isFinite(t))
              return o("AdsInsightsUnits").getDefaultValueLabel();
          }),
          (t.getCostPerResultUnitLabel = function (t) {
            var e = o("AdsInsightsUnits").getPerLabelOrNull(this.unit);
            if (e != null && e !== "") return e;
            if (Number.isFinite(t))
              return o("AdsInsightsUnits").getDefaultPerLabel();
          }),
          (t.getCostPerResultUnitAndAttributionLabel = function (t, n, r, o) {
            var e = this.getCostPerResultUnitLabel(t),
              a = null;
            return (o === !0 && (a = T(n, r)), D(e, a, n));
          }),
          (t.getResultUnitAndAttributionLabel = function (t, n, r, o) {
            var e = this.getResultsUnitLabel(t),
              a = null;
            return (o === !0 && (a = T(n, r)), D(e, a, n));
          }),
          (t.getResultValueUnitAndAttributionLabel = function (t, n, r, o) {
            var e = this.getResultValuesUnitLabel(t),
              a = null;
            return (o === !0 && (a = T(n, r)), D(e, a, n));
          }),
          e
        );
      })(),
      h = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t) || this), (r.customConversion = n), r);
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getPluralUnitLabel = function () {
            return this.getSingleUnitLabel();
          }),
          (n.getSingleUnitLabel = function () {
            return this.customConversion && this.customConversion.name;
          }),
          (n.getCostPerResultUnitLabel = function (t) {
            var e = this.customConversion && this.customConversion.name;
            return e != null && e !== ""
              ? s._(/*BTDS*/ "", [s._param("custom_conversion_name", e)])
              : Number.isFinite(t)
                ? o("AdsInsightsUnits").getDefaultPerLabel()
                : void 0;
          }),
          (n.getResultValuesUnitLabel = function (t) {
            var e = this.customConversion && this.customConversion.name;
            return e != null && e !== ""
              ? s._(/*BTDS*/ "", [s._param("custom_conversion_name", e)])
              : Number.isFinite(t)
                ? o("AdsInsightsUnits").getDefaultValueLabel()
                : void 0;
          }),
          t
        );
      })(g),
      y = (function (e) {
        function t(t, n) {
          var r, o;
          o = e.call(this, t) || this;
          var a = (r = P(t)) != null ? r : [],
            i = [];
          for (var l of a) {
            var s = n == null ? void 0 : n[f(l)];
            s != null && s !== "" && i.push(s);
          }
          return ((o.conversionNames = i.length === a.length ? i : []), o);
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getPluralUnitLabel = function () {
            return this.getSingleUnitLabel();
          }),
          (n.getSingleUnitLabel = function () {
            return this.conversionNames.length === 0
              ? s._(/*BTDS*/ "")
              : r("intlList")(this.conversionNames);
          }),
          (n.getCostPerResultUnitLabel = function (t) {
            return s._(/*BTDS*/ "", [
              s._param("conversion_list_label", this.getSingleUnitLabel()),
            ]);
          }),
          (n.getResultValuesUnitLabel = function (t) {
            return s._(/*BTDS*/ "", [
              s._param("conversion_list_label", this.getSingleUnitLabel()),
            ]);
          }),
          t
        );
      })(g),
      C = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t) || this), (r.eventName = n), r);
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getPluralUnitLabel = function () {
            return this.getSingleUnitLabel();
          }),
          (n.getSingleUnitLabel = function () {
            return this.eventName;
          }),
          (n.getCostPerResultUnitLabel = function (t) {
            return s._(/*BTDS*/ "", [
              s._param("custom_event_name", this.eventName),
            ]);
          }),
          (n.getResultValuesUnitLabel = function (t) {
            return s._(/*BTDS*/ "", [
              s._param("custom_event_name", this.eventName),
            ]);
          }),
          t
        );
      })(g),
      b = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t, n) || this), (r.eventName = n), r);
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getPluralUnitLabel = function () {
            var e;
            return this.getPostConversionUnitLabel(
              (e = o("AdsInsightsUnits").getLabelOrNull(this.eventName, !0)) !=
                null
                ? e
                : this.eventName,
            );
          }),
          (n.getPostConversionUnitLabel = function (t) {
            return s._(/*BTDS*/ "", [
              s._param("post_conversion_event_name", t),
            ]);
          }),
          (n.getCostPerResultUnitLabel = function (t) {
            return s._(/*BTDS*/ "");
          }),
          (n.getResultValuesUnitLabel = function (t) {
            return s._(/*BTDS*/ "");
          }),
          t
        );
      })(C),
      v = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t) || this), (r.events = n), r);
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getPluralUnitLabel = function () {
            return o(
              "AdsInsightsMCMEConversions",
            ).format3COCustomEventResultLabel(this.events);
          }),
          (n.getSingleUnitLabel = function () {
            return this.getPluralUnitLabel();
          }),
          (n.getCostPerResultUnitLabel = function (t) {
            var e = this.getPluralUnitLabel();
            return e == null
              ? null
              : s._(/*BTDS*/ "", [s._param("custom event label", e)]);
          }),
          t
        );
      })(g),
      S = (function (e) {
        function t(t) {
          return e.call(this, t) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getPluralUnitLabel = function () {
            return this.getSingleUnitLabel();
          }),
          (n.getSingleUnitLabel = function () {
            return M();
          }),
          (n.getCostPerResultUnitLabel = function (t) {
            return this.getSingleUnitLabel();
          }),
          (n.getResultValuesUnitLabel = function (t) {
            return this.getSingleUnitLabel();
          }),
          t
        );
      })(g),
      R = "mixed",
      L = "unknown",
      E = "_multi_label";
    function k(e, t) {
      var n = o("AdsInsightsMCMEConversions").getMCMEIndicatorCustomEvents(e);
      if (n != null) return new v(e, n);
      if (P(e) != null) return new y(e, t);
      if (x(e)) return new h(e, t);
      if (N(e)) return new S(e);
      var r = new g(e);
      if (
        e.startsWith("custom_event_actions_add_meta_leads") ||
        e.startsWith("grouped_pixel_custom_conversions_meta_leads")
      ) {
        var a = o(
          "AdsMultiDestinationReportingUtils",
        ).isMDReportingMultiLabelQEOn()
          ? e.split(".")[0] + E
          : e.split(".")[0];
        r = new g(a);
      } else if (
        e.startsWith("offsite_purchase_add_20_s_calls") ||
        e.startsWith("offsite_lead_add_20_s_calls") ||
        e.startsWith("offsite_content_view_add_20_s_calls") ||
        e.startsWith("offsite_complete_registration_add_20_s_calls") ||
        e.startsWith("offsite_initiate_checkout_add_20_s_calls") ||
        e.startsWith("offsite_add_to_cart_add_20_s_calls") ||
        e.startsWith("offsite_contact_website_add_20_s_calls") ||
        e.startsWith("offsite_schedule_add_20_s_calls") ||
        e.startsWith("offsite_submit_application_add_20_s_calls") ||
        e.startsWith("offsite_start_trial_add_20_s_calls") ||
        e.startsWith("offsite_search_add_20_s_calls") ||
        e.startsWith("custom_event_actions_add_20_s_calls") ||
        e.startsWith("grouped_pixel_custom_conversions_add_20_s_calls")
      ) {
        var i = e.split(".")[0] + E;
        r = new g(i);
      } else
        o("AdsMultiDestinationReportingUtils").isMDReportingAggActionType(e) &&
          o(
            "AdsMultiDestinationReportingUtils",
          ).isMDReportingMultiLabelQEOn() &&
          (r = new g(e + E));
      if (!r.getResultsUnitLabel()) {
        var l = e.split(".");
        (l.findIndex(function (e) {
          return e === "app_custom_event";
        }) === 0 &&
          l.length === 2 &&
          (r = new C(e, l[1])),
          l.findIndex(function (e) {
            return e === "fb_pixel_custom";
          }) === 1 &&
            l.length === 3 &&
            (r = new C(e, l[2])),
          e.startsWith("post_conversion_signal_custom_event_indicator") &&
            (r = new b(e, e.split(":")[1])));
      }
      return r;
    }
    function I(e, t) {
      if (t.length !== 0) {
        if (!_[e]) {
          var n = t.find(function (t) {
            return t.id === e;
          });
          _[e] = n;
        }
        return _[e];
      }
    }
    function T(e, t) {
      return r("observeRuntimeType")(
        o("AdsInsightsAttributionWindowUtil").getAttributionWindowComboLabel(
          e,
          t,
        ),
        "AdsInsightsResultUtil.getAttributionWindowLabel.return",
      );
    }
    function D(e, t, n) {
      var r,
        a = n != null && o("AdsInsightsAttributionWindows").isSKAN(n);
      return (
        e != null && e !== "" && t != null && t !== "" && !a
          ? (r =
              n === "dda"
                ? o("AdsDDAStrings").getIncrementalColumnLabel(e)
                : s._(/*BTDS*/ "", [
                    s._param("unit_label", e),
                    s._param("attribution_window_label", t),
                  ]))
          : e != null && e !== "" && (r = e),
        r
      );
    }
    function x(e) {
      return m.test(e);
    }
    function $(e) {
      return "omni_custom_conversion.custom." + e.join(".");
    }
    function P(e) {
      if (e == null) return null;
      var t = p.exec(e);
      return t == null ? null : t[1].split(".");
    }
    function N(e) {
      return e === R;
    }
    function M() {
      return s._(/*BTDS*/ "");
    }
    function w(e, t, n) {
      var o,
        a = (o = e == null ? void 0 : e.length) != null ? o : 0;
      return s._(/*BTDS*/ "", [
        s._param(
          "list of multiple attribution settings",
          a > 3 && t === !0 ? (e == null ? void 0 : e.slice(0, 1)) : e,
        ),
        s._param(
          "expand / collapse attribution settings options",
          a > 3
            ? t === !0
              ? d.jsx(r("GeoLink.react"), {
                  onClick: n,
                  children: s._(/*BTDS*/ "", [
                    s._param(
                      "view x number more of attribution settings",
                      a - 3,
                    ),
                  ]),
                })
              : d.jsx(r("GeoLink.react"), {
                  onClick: n,
                  children: s._(/*BTDS*/ ""),
                })
            : null,
        ),
      ]);
    }
    w.displayName = w.name + " [from " + i.id + "]";
    function A(e, t, n) {
      var o,
        a = (o = e == null ? void 0 : e.length) != null ? o : 0,
        i = 3;
      return s._(/*BTDS*/ "", [
        s._param(
          "list of multiple attribution settings",
          a > i && t === !0 ? (e == null ? void 0 : e.slice(0, 1)) : e,
        ),
        s._param(
          "expand / collapse attribution settings options",
          a > i
            ? t === !0
              ? d.jsx(r("GeoLink.react"), {
                  onClick: n,
                  children: s._(/*BTDS*/ "", [
                    s._param(
                      "view x number more of attribution settings",
                      a - i,
                    ),
                  ]),
                })
              : d.jsx(r("GeoLink.react"), {
                  onClick: n,
                  children: s._(/*BTDS*/ ""),
                })
            : null,
        ),
      ]);
    }
    A.displayName = A.name + " [from " + i.id + "]";
    function F(e, t, n) {
      var o,
        a = (o = e == null ? void 0 : e.length) != null ? o : 0,
        i = 3;
      return s._(/*BTDS*/ "", [
        s._param(
          "list of multiple attribution settings",
          a > i && t === !0 ? (e == null ? void 0 : e.slice(0, 1)) : e,
        ),
        s._param(
          "expand / collapse attribution settings options",
          a > i
            ? t === !0
              ? d.jsx(r("GeoLink.react"), {
                  onClick: n,
                  children: s._(/*BTDS*/ "", [
                    s._param(
                      "view x number more of attribution settings",
                      a - i,
                    ),
                  ]),
                })
              : d.jsx(r("GeoLink.react"), {
                  onClick: n,
                  children: s._(/*BTDS*/ ""),
                })
            : null,
        ),
      ]);
    }
    F.displayName = F.name + " [from " + i.id + "]";
    function O(e, t, n, r, o) {
      return (
        o === void 0 && (o = !1),
        t != null && t !== ""
          ? o
            ? k(t, n).getCostPerResultUnitAndAttributionLabel(
                r,
                "default",
                e,
                !0,
              )
            : k(t, n).getResultUnitAndAttributionLabel(r, "default", e, !0)
          : null
      );
    }
    function B(t) {
      return (
        (e || (e = r("areEqual")))(t, [r("AdsAPIObjectives").CONVERSIONS]) ||
        (e || (e = r("areEqual")))(t, [r("AdsAPIObjectives").APP_INSTALLS])
      );
    }
    function W(t) {
      var n = Object.keys(t);
      if ((u || (u = r("isEmpty")))(n)) return !1;
      if (n.length > 1) return !0;
      var o = n[0],
        a = Object.keys(t[o]);
      return B(n) && (a.length > 1 || (e || (e = r("areEqual")))(a, [R]));
    }
    ((l.getOmniCustomConversionNameKey = f),
      (l.MIXED_UNIT = R),
      (l.UNKNOWN_INDICATOR = L),
      (l.getUnit = k),
      (l.getCustomConversionConfig = I),
      (l.getAttributionWindowLabel = T),
      (l.mergeUnitAndAttributionLabel = D),
      (l.isCustomConversionUnit = x),
      (l.makeOmniCustomConversionUnit = $),
      (l.getOmniCustomConversionIDs = P),
      (l.isMixedUnit = N),
      (l.getMixedUnitLabel = M),
      (l.getResultsNullStateContent = w),
      (l.getResultValuesNullStateContent = A),
      (l.getResultRoasNullStateContent = F),
      (l.getOptimizationResultAttributionText = O),
      (l.isMixedEnableObjective = B),
      (l.hasMultipleObjectives = W));
  },
  226,
);
