__d(
  "AdsInsightsAttributionWindowUtil",
  [
    "fbt",
    "AdsDDAStrings",
    "AdsInsightsAttributionWindows",
    "AdsReportBuilderCompareAttributionWindowUtils",
    "intlList",
    "isFalsey",
    "memoizeStringOnly",
    "memoizeWithArgsWeak",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e;
    function u(e) {
      var t = o("AdsInsightsAttributionWindows").getDays(e);
      return s._(/*BTDS*/ "", [
        s._param("number", t, [0]),
        s._enum(t === 1 ? "day" : "days", { day: "day", days: "days" }),
      ]);
    }
    function c(e) {
      if (o("AdsInsightsAttributionWindows").isDefault(e))
        return s._(/*BTDS*/ "");
      if (e === "inline") return s._(/*BTDS*/ "");
      if (e === "dda") return o("AdsDDAStrings").DATA_DRIVEN_ATTRIBUTION_LABEL;
      var t = o("AdsInsightsAttributionWindows").getDays(e),
        n = o("AdsInsightsAttributionWindows").isClick(e);
      return s._(/*BTDS*/ "", [
        s._plural(t),
        s._enum(n ? "click" : "view", { click: "click", view: "view" }),
        s._param("number_of_days", t),
      ]);
    }
    function d(e) {
      return o("AdsInsightsAttributionWindows").isDefault(e)
        ? s._(/*BTDS*/ "")
        : S(e);
    }
    function m(e) {
      if (o("AdsInsightsAttributionWindows").isDefault(e))
        return s._(/*BTDS*/ "");
      var t = o("AdsInsightsAttributionWindows").getDays(e);
      return s._(/*BTDS*/ "", [s._param("number_of_days", t)]);
    }
    function p(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionWindowUtil.getAttributionWindowType.attributionWindow",
        ),
        o("AdsInsightsAttributionWindows").isClick(e) ||
        o("AdsInsightsAttributionWindows").isAllClick(e) ||
        o("AdsInsightsAttributionWindows").isFirstClick(e)
          ? "click"
          : o("AdsInsightsAttributionWindows").isAttention(e)
            ? "attention"
            : o("AdsInsightsAttributionWindows").isView(e) ||
                o("AdsInsightsAttributionWindows").isAllView(e) ||
                o("AdsInsightsAttributionWindows").isFirstView(e)
              ? "view"
              : o("AdsInsightsAttributionWindows").isEVC(e)
                ? "engaged-view"
                : null
      );
    }
    function _(e) {
      if (o("AdsInsightsAttributionWindows").isDefault(e))
        return s._(/*BTDS*/ "");
      if (o("AdsInsightsAttributionWindows").isIncrementality(e))
        return s._(/*BTDS*/ "");
      if (o("AdsInsightsAttributionWindows").isPassback(e))
        return s._(/*BTDS*/ "");
      if (e === "dda") return o("AdsDDAStrings").DATA_DRIVEN_ATTRIBUTION_LABEL;
      if (o("AdsInsightsAttributionWindows").isEVC(e)) return s._(/*BTDS*/ "");
      var t = p(e);
      return t == null
        ? s._(/*BTDS*/ "", [s._param("number_of_days", v(e))])
        : s._(/*BTDS*/ "", [
            s._enum(t, {
              attention: "attention",
              click: "click",
              view: "view",
              "engaged-view": "engaged-view",
            }),
            s._param(
              "number_of_days",
              v(
                o("AdsInsightsAttributionWindows").isFirstConversion(e)
                  ? o(
                      "AdsReportBuilderCompareAttributionWindowUtils",
                    ).convertFirstAndAllConversionToPlainConversion(e)
                  : e,
              ),
            ),
          ]);
    }
    function f(e, t) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionWindowUtil.getAttributionWindowComboLabel.attributionWindow",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsAttributionWindowUtil.getAttributionWindowComboLabel.defaultAttributionWindows",
        ),
        r("isFalsey")(e) ||
          o("AdsInsightsAttributionWindows").isSKAN(e) ||
          o("AdsInsightsAttributionWindows").isIncrementality(e) ||
          o("AdsInsightsAttributionWindows").isPassback(e))
      )
        return r("observeRuntimeType")(
          null,
          "AdsInsightsAttributionWindowUtil.getAttributionWindowComboLabel.return",
        );
      if (e === "inline")
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsAttributionWindowUtil.getAttributionWindowComboLabel.return",
        );
      if (e === "dda")
        return r("observeRuntimeType")(
          o("AdsDDAStrings").DATA_DRIVEN_ATTRIBUTION_WINDOW_TYPE_LABEL,
          "AdsInsightsAttributionWindowUtil.getAttributionWindowComboLabel.return",
        );
      if (t != null && t.length) {
        if (e !== "default")
          return r("observeRuntimeType")(
            v(e),
            "AdsInsightsAttributionWindowUtil.getAttributionWindowComboLabel.return",
          );
        var n = t.map(function (e) {
          return S(e);
        });
        return r("observeRuntimeType")(
          s._(/*BTDS*/ "", [
            s._param("attributionWindowsList", r("intlList")(n)),
          ]),
          "AdsInsightsAttributionWindowUtil.getAttributionWindowComboLabel.return",
        );
      } else
        return r("observeRuntimeType")(
          e !== "default" ? R(e) : null,
          "AdsInsightsAttributionWindowUtil.getAttributionWindowComboLabel.return",
        );
    }
    function g(e) {
      return e === "skan_view" ? "View" : e === "skan_click" ? "Click" : null;
    }
    function h(e) {
      switch (e) {
        case "skan_view":
          return "View, Postback 1";
        case "skan_click":
          return "Click, Postback 1";
        case "skan_view_second_postback":
          return "View, Postback 2";
        case "skan_click_second_postback":
          return "Click, Postback 2";
        case "skan_view_third_postback":
          return "View, Postback 3";
        case "skan_click_third_postback":
          return "Click, Postback 3";
      }
      return null;
    }
    function y(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionWindowUtil.getSKANLabelWithGK.attributionWindow",
        ),
        r("observeRuntimeType")(
          s._(/*BTDS*/ "", [s._param("SKAN label", g(e))]),
          "AdsInsightsAttributionWindowUtil.getSKANLabelWithGK.return",
        )
      );
    }
    function C(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("View or Click", t === !0 ? h(e) : g(e)),
      ]);
    }
    var b = r("memoizeWithArgsWeak")(C),
      v = (e = r("memoizeStringOnly"))(m),
      S = e(_),
      R = e(u),
      L = e(c),
      E = e(d);
    ((l.getAttributionWindowType = p),
      (l.getAttributionWindowComboLabel = f),
      (l.getSKANLabelWithGK = y),
      (l.getSKANHeaderLabel = b),
      (l.getDayLabel = v),
      (l.getDayLabelWithAttributionType = S),
      (l.getDaysLabel = R),
      (l.getLabel = L),
      (l.getLabelCAW = E));
  },
  226,
);
