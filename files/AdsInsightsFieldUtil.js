__d(
  "AdsInsightsFieldUtil",
  [
    "fbt",
    "invariant",
    "Ads3COCustomEventColumnsUtil",
    "AdsDDAStrings",
    "AdsInsightsAttributionWindows",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsFieldUtil.attributionWindowsToAPIParam.attributionWindows",
        ),
        e.length === 0
          ? r("observeRuntimeType")(
              o("AdsInsightsAttributionWindows").getDefaultWindows(),
              "AdsInsightsFieldUtil.attributionWindowsToAPIParam.return",
            )
          : r("observeRuntimeType")(
              e,
              "AdsInsightsFieldUtil.attributionWindowsToAPIParam.return",
            )
      );
    }
    function c(e, t, n) {
      (r("observeRuntimeType")(
        e,
        "AdsInsightsFieldUtil.getCustomConversionFieldLabel.goal",
      ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsFieldUtil.getCustomConversionFieldLabel.actionFieldType",
        ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsFieldUtil.getCustomConversionFieldLabel.attributionWindowType",
        ));
      var a;
      switch (t) {
        case "actions":
          a = e.isArchived
            ? s._(/*BTDS*/ "", [
                s._param("customConversionName", e.customConversionName),
              ])
            : e.customConversionName;
          break;
        case "action_values":
          a = e.isArchived
            ? s._(/*BTDS*/ "", [
                s._param("customConversionName", e.customConversionName),
              ])
            : s._(/*BTDS*/ "", [
                s._param("customConversionName", e.customConversionName),
              ]);
          break;
        case "cost_per_action_type":
          a = e.isArchived
            ? s._(/*BTDS*/ "", [
                s._param("customConversionName", e.customConversionName),
              ])
            : s._(/*BTDS*/ "", [
                s._param("customConversionName", e.customConversionName),
              ]);
          break;
        default:
          u(0, 82, t);
      }
      return n === "dda"
        ? r("observeRuntimeType")(
            o("AdsDDAStrings").getIncrementalColumnLabel(a) || a,
            "AdsInsightsFieldUtil.getCustomConversionFieldLabel.return",
          )
        : r("observeRuntimeType")(
            a,
            "AdsInsightsFieldUtil.getCustomConversionFieldLabel.return",
          );
    }
    function d(e, t, n, a) {
      var i, l;
      if (
        ((l = r("observeRuntimeType"))(
          e,
          "AdsInsightsFieldUtil.getCustomEventFieldLabel.customEventName",
        ),
        l(t, "AdsInsightsFieldUtil.getCustomEventFieldLabel.actionFieldType"),
        l(
          n,
          "AdsInsightsFieldUtil.getCustomEventFieldLabel.attributionWindowType",
        ),
        l(a, "AdsInsightsFieldUtil.getCustomEventFieldLabel.actionType"),
        a != null && a.startsWith("offsite_conversion.fb_pixel_custom_pltv"))
      )
        return r("observeRuntimeType")(
          s._(/*BTDS*/ "", [s._param("customEventName", e)]),
          "AdsInsightsFieldUtil.getCustomEventFieldLabel.return",
        );
      var c;
      switch (t) {
        case "conversions":
          c = s._(/*BTDS*/ "", [s._param("customEventName", e)]);
          break;
        case "cost_per_conversion":
          c = s._(/*BTDS*/ "", [s._param("customEventName", e)]);
          break;
        case "conversion_values":
          c = s._(/*BTDS*/ "", [s._param("customEventName", e)]);
          break;
        default:
          u(0, 82, t);
      }
      var d = (i = m(c, e, a)) != null ? i : c;
      return n === "dda"
        ? r("observeRuntimeType")(
            o("AdsDDAStrings").getIncrementalColumnLabel(d) || d,
            "AdsInsightsFieldUtil.getCustomEventFieldLabel.return",
          )
        : r("observeRuntimeType")(
            d,
            "AdsInsightsFieldUtil.getCustomEventFieldLabel.return",
          );
    }
    function m(e, t, n) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsFieldUtil.getChannelQualifiedLabel.label",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsFieldUtil.getChannelQualifiedLabel.customEventName",
        ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsFieldUtil.getChannelQualifiedLabel.actionType",
        ),
        !o(
          "Ads3COCustomEventColumnsUtil",
        ).getIsAccountIn3COCustomEventColumnsSeparation() ||
          n == null ||
          !o("Ads3COCustomEventColumnsUtil").isChannelAmbiguousCustomEventName(
            t,
          ))
      )
        return r("observeRuntimeType")(
          null,
          "AdsInsightsFieldUtil.getChannelQualifiedLabel.return",
        );
      var a = n.startsWith("app_custom_event."),
        i = n.startsWith("offsite_conversion.fb_pixel_custom.");
      return !a && !i
        ? r("observeRuntimeType")(
            null,
            "AdsInsightsFieldUtil.getChannelQualifiedLabel.return",
          )
        : r("observeRuntimeType")(
            a
              ? s._(/*BTDS*/ "", [s._param("appCustomEventColumnLabel", e)])
              : s._(/*BTDS*/ "", [s._param("webCustomEventColumnLabel", e)]),
            "AdsInsightsFieldUtil.getChannelQualifiedLabel.return",
          );
    }
    ((l.attributionWindowsToAPIParam = e),
      (l.getCustomConversionFieldLabel = c),
      (l.getCustomEventFieldLabel = d));
  },
  226,
);
