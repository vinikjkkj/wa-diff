__d(
  "AdsInsightsAttributionSettingsUtil",
  [
    "fbt",
    "invariant",
    "AdsInsightsAttributionWindowUtil",
    "AdsInsightsAttributionWindows",
    "AdsInsightsCustomAttributionSettingUtils",
    "AdsInsightsField",
    "AdsInsightsMetricNames",
    "AdsMgmt2025H2ExperimentUtils",
    "AdsMgmt2026ActionToActionExperimentUtils",
    "AdsPEFilterFields",
    "AdsPEFilterOperatorConfig",
    "adsMgmtFilterStringValueSetRenderer",
    "justknobx",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = s._(/*BTDS*/ "");
    function c(e) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionSettingsUtil.getLabel.attributionSetting",
        ),
        e === "multiple")
      )
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      if (e === "na")
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      if (e === "skan")
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      if (e === "incrementality")
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      if (e === "1d_sequenced")
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      if (e === "sequenced")
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      if (e === "7d_sequenced")
        return r("observeRuntimeType")(
          o(
            "AdsMgmt2026ActionToActionExperimentUtils",
          ).getIsAccountInA2AMar2026WithoutExposure()
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ ""),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      if (e === "28d_sequenced")
        return r("observeRuntimeType")(
          s._(/*BTDS*/ ""),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      if (
        o(
          "AdsInsightsCustomAttributionSettingUtils",
        ).isCustomAttributionSetting(e)
      )
        return r("observeRuntimeType")(
          o(
            "AdsInsightsCustomAttributionSettingUtils",
          ).getCustomAttributionSettingLabel(e),
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      var t = p(e);
      if (t == null)
        return r("observeRuntimeType")(
          void 0,
          "AdsInsightsAttributionSettingsUtil.getLabel.return",
        );
      var n = _(e),
        a = f(e),
        i = o("AdsInsightsAttributionWindowUtil").getDayLabel(t);
      return n != null && a != null
        ? r("observeRuntimeType")(
            s._(/*BTDS*/ "", [
              s._enum("evt", { evc: "engaged-view", evt: "engagement" }),
              s._param("click_number_of_days", i),
              s._param(
                "view_number_of_days",
                o("AdsInsightsAttributionWindowUtil").getDayLabel(n),
              ),
              s._param(
                "evc_number_of_days",
                o("AdsInsightsAttributionWindowUtil").getDayLabel(a),
              ),
            ]),
            "AdsInsightsAttributionSettingsUtil.getLabel.return",
          )
        : n != null
          ? r("observeRuntimeType")(
              s._(/*BTDS*/ "", [
                s._param("click_number_of_days", i),
                s._param(
                  "view_number_of_days",
                  o("AdsInsightsAttributionWindowUtil").getDayLabel(n),
                ),
              ]),
              "AdsInsightsAttributionSettingsUtil.getLabel.return",
            )
          : a != null
            ? r("observeRuntimeType")(
                s._(/*BTDS*/ "", [
                  s._enum("evt", { evc: "engaged-view", evt: "engagement" }),
                  s._param("click_number_of_days", i),
                  s._param(
                    "evc_number_of_days",
                    o("AdsInsightsAttributionWindowUtil").getDayLabel(a),
                  ),
                ]),
                "AdsInsightsAttributionSettingsUtil.getLabel.return",
              )
            : r("observeRuntimeType")(
                s._(/*BTDS*/ "", [s._param("click_number_of_days", i)]),
                "AdsInsightsAttributionSettingsUtil.getLabel.return",
              );
    }
    function d(t) {
      return (
        r("observeRuntimeType")(
          t,
          "AdsInsightsAttributionSettingsUtil.getSublabel.attributionSettingVal",
        ),
        r("observeRuntimeType")(
          t === "skan" ? e : null,
          "AdsInsightsAttributionSettingsUtil.getSublabel.return",
        )
      );
    }
    function m(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionSettingsUtil.getConversionCountSublabel.conversionCount",
        ),
        r("observeRuntimeType")(
          e === "ALL_CONVERSIONS"
            ? s._(/*BTDS*/ "")
            : e === "FIRST_CONVERSION"
              ? s._(/*BTDS*/ "")
              : e === "MIXED_CONVERSIONS"
                ? s._(/*BTDS*/ "")
                : e === ""
                  ? null
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })(),
          "AdsInsightsAttributionSettingsUtil.getConversionCountSublabel.return",
        )
      );
    }
    function p(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionSettingsUtil.getClickAttributionWindow.attributionSetting",
        ),
        r("observeRuntimeType")(
          e === "multiple" ||
            e === "skan" ||
            e === "na" ||
            e === "incrementality" ||
            e === "1d_sequenced" ||
            e === "7d_sequenced" ||
            e === "28d_sequenced" ||
            e === "sequenced" ||
            e === "1d_passback" ||
            e === "7d_passback" ||
            e === "28d_passback" ||
            e === "custom"
            ? null
            : e === "1d_click" ||
                e === "1d_view_1d_click" ||
                e === "1d_view_1d_click_1d_ev" ||
                e === "1d_click_1d_ev"
              ? "1d_click"
              : e === "7d_click" ||
                  e === "1d_view_7d_click" ||
                  e === "7d_view_7d_click" ||
                  e === "1d_view_7d_click_1d_ev" ||
                  e === "7d_click_1d_ev"
                ? "7d_click"
                : e === "28d_click" ||
                    e === "1d_view_28d_click" ||
                    e === "7d_view_28d_click" ||
                    e === "28d_view_28d_click"
                  ? "28d_click"
                  : void 0,
          "AdsInsightsAttributionSettingsUtil.getClickAttributionWindow.return",
        )
      );
    }
    function _(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionSettingsUtil.getViewAttributionWindow.attributionSetting",
        ),
        r("observeRuntimeType")(
          e === "1d_click" ||
            e === "7d_click" ||
            e === "28d_click" ||
            e === "multiple" ||
            e === "skan" ||
            e === "1d_click_1d_ev" ||
            e === "7d_click_1d_ev" ||
            e === "na" ||
            e === "incrementality" ||
            e === "1d_sequenced" ||
            e === "7d_sequenced" ||
            e === "28d_sequenced" ||
            e === "sequenced" ||
            e === "1d_passback" ||
            e === "7d_passback" ||
            e === "28d_passback" ||
            e === "custom"
            ? null
            : e === "1d_view_1d_click" ||
                e === "1d_view_7d_click" ||
                e === "1d_view_28d_click" ||
                e === "1d_view_1d_click_1d_ev" ||
                e === "1d_view_7d_click_1d_ev"
              ? "1d_view"
              : e === "7d_view_7d_click" || e === "7d_view_28d_click"
                ? "7d_view"
                : e === "28d_view_28d_click"
                  ? "28d_view"
                  : void 0,
          "AdsInsightsAttributionSettingsUtil.getViewAttributionWindow.return",
        )
      );
    }
    function f(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionSettingsUtil.getEvcAttributionWindow.attributionSetting",
        ),
        r("observeRuntimeType")(
          e === "multiple" ||
            e === "na" ||
            e === "skan" ||
            e === "1d_click" ||
            e === "28d_click" ||
            e === "7d_click" ||
            e === "1d_view_1d_click" ||
            e === "1d_view_28d_click" ||
            e === "28d_view_28d_click" ||
            e === "7d_view_28d_click" ||
            e === "1d_view_7d_click" ||
            e === "7d_view_7d_click" ||
            e === "incrementality" ||
            e === "1d_sequenced" ||
            e === "7d_sequenced" ||
            e === "28d_sequenced" ||
            e === "sequenced" ||
            e === "1d_passback" ||
            e === "7d_passback" ||
            e === "28d_passback" ||
            e === "custom"
            ? null
            : e === "1d_click_1d_ev" ||
                e === "1d_view_1d_click_1d_ev" ||
                e === "7d_click_1d_ev" ||
                e === "1d_view_7d_click_1d_ev"
              ? "1d_ev"
              : void 0,
          "AdsInsightsAttributionSettingsUtil.getEvcAttributionWindow.return",
        )
      );
    }
    function g() {
      var e = [
        "1d_click",
        "7d_click",
        "1d_view_1d_click",
        "1d_view_7d_click",
        "skan",
        "incrementality",
        "1d_click_1d_ev",
        "1d_view_1d_click_1d_ev",
        "7d_click_1d_ev",
        "1d_view_7d_click_1d_ev",
      ];
      (o(
        "AdsMgmt2026ActionToActionExperimentUtils",
      ).getIsAccountInA2AMar2026WithoutExposure()
        ? e.push("sequenced")
        : o(
            "AdsMgmt2026ActionToActionExperimentUtils",
          ).getIsAccountInA2AWithoutExposure() && e.push("7d_sequenced"),
        o(
          "AdsMgmt2025H2ExperimentUtils",
        ).getIsAccountInPassbackOpenBetaReporting() &&
          e.push(r("justknobx")._("5492") ? "custom" : "28d_passback"));
      var t = e.map(function (e) {
        return { value: e };
      });
      return r("observeRuntimeType")(
        {
          text: r("AdsInsightsMetricNames")[
            r("AdsInsightsField").ATTRIBUTION_SETTING
          ],
          overwriteText: r("AdsInsightsMetricNames")[
            r("AdsInsightsField").ATTRIBUTION_SETTING
          ],
          field: r("AdsPEFilterFields").ATTRIBUTION_SETTING,
          operators: [
            r("AdsPEFilterOperatorConfig").IN,
            r("AdsPEFilterOperatorConfig").NOT_IN,
          ],
          values: t,
          valueRenderer: c,
          valueSetRenderer: r("adsMgmtFilterStringValueSetRenderer"),
        },
        "AdsInsightsAttributionSettingsUtil.getAttributionSettingFilterConfig.return",
      );
    }
    function h(e) {
      return e === o("AdsInsightsAttributionWindows").getDefault()
        ? "default"
        : e === o("AdsInsightsAttributionWindows").getInline() || e === "dda"
          ? e
          : o("AdsInsightsAttributionWindows").isView(e)
            ? "view"
            : "click";
    }
    function y(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsAttributionSettingsUtil.getAttributionWindowWeight.attributionWindow",
        ),
        r("observeRuntimeType")(
          e === "default"
            ? -1
            : e === "inline"
              ? 0
              : e === "1d_view" || e === "1d_view_all_conversions"
                ? 1
                : e === "1d_view_first_conversion"
                  ? 2
                  : e === "1d_ev" || e === "1d_ev_all_conversions"
                    ? 3
                    : e === "1d_ev_first_conversion"
                      ? 4
                      : e === "1d_click" || e === "1d_click_all_conversions"
                        ? 5
                        : e === "1d_click_first_conversion"
                          ? 6
                          : e === "7d_view"
                            ? 7
                            : e === "7d_click" ||
                                e === "7d_click_all_conversions"
                              ? 8
                              : e === "7d_click_first_conversion"
                                ? 9
                                : e === "28d_view"
                                  ? 10
                                  : e === "28d_click" ||
                                      e === "28d_click_all_conversions"
                                    ? 11
                                    : e === "28d_click_first_conversion"
                                      ? 12
                                      : e === "incrementality" ||
                                          e === "incrementality_all_conversions"
                                        ? 13
                                        : e ===
                                            "incrementality_first_conversion"
                                          ? 14
                                          : e === "skan_view"
                                            ? 15
                                            : e === "skan_view_second_postback"
                                              ? 16
                                              : e === "skan_view_third_postback"
                                                ? 17
                                                : e === "skan_click"
                                                  ? 18
                                                  : e ===
                                                      "skan_click_second_postback"
                                                    ? 19
                                                    : e ===
                                                        "skan_click_third_postback"
                                                      ? 20
                                                      : e === "dda"
                                                        ? 21
                                                        : e === "28d_passback"
                                                          ? 22
                                                          : e === "custom"
                                                            ? 23
                                                            : u(
                                                                !1,
                                                                "Invalid attribution window %s",
                                                                e,
                                                              ),
          "AdsInsightsAttributionSettingsUtil.getAttributionWindowWeight.return",
        )
      );
    }
    ((l.getLabel = c),
      (l.getSublabel = d),
      (l.getConversionCountSublabel = m),
      (l.getClickAttributionWindow = p),
      (l.getViewAttributionWindow = _),
      (l.getAttributionSettingFilterConfig = g),
      (l.getAttributionWindowType = h),
      (l.getAttributionWindowWeight = y));
  },
  226,
);
