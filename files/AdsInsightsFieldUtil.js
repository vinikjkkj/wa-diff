__d(
  "AdsInsightsFieldUtil",
  [
    "fbt",
    "invariant",
    "Ads3COCustomEventColumnsUtil",
    "AdsDDAStrings",
    "AdsInsightsAttributionWindows",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e(e) {
      return e.length === 0
        ? o("AdsInsightsAttributionWindows").getDefaultWindows()
        : e;
    }
    function c(e, t, n) {
      var r;
      switch (t) {
        case "actions":
          r = e.isArchived
            ? s._(/*BTDS*/ "", [
                s._param("customConversionName", e.customConversionName),
              ])
            : e.customConversionName;
          break;
        case "action_values":
          r = e.isArchived
            ? s._(/*BTDS*/ "", [
                s._param("customConversionName", e.customConversionName),
              ])
            : s._(/*BTDS*/ "", [
                s._param("customConversionName", e.customConversionName),
              ]);
          break;
        case "cost_per_action_type":
          r = e.isArchived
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
      return (
        (n === "dda" && o("AdsDDAStrings").getIncrementalColumnLabel(r)) || r
      );
    }
    function d(e, t, n, r) {
      var a;
      if (r != null && r.startsWith("offsite_conversion.fb_pixel_custom_pltv"))
        return s._(/*BTDS*/ "", [s._param("customEventName", e)]);
      var i;
      switch (t) {
        case "conversions":
          i = s._(/*BTDS*/ "", [s._param("customEventName", e)]);
          break;
        case "cost_per_conversion":
          i = s._(/*BTDS*/ "", [s._param("customEventName", e)]);
          break;
        case "conversion_values":
          i = s._(/*BTDS*/ "", [s._param("customEventName", e)]);
          break;
        default:
          u(0, 82, t);
      }
      var l = (a = m(i, e, r)) != null ? a : i;
      return (
        (n === "dda" && o("AdsDDAStrings").getIncrementalColumnLabel(l)) || l
      );
    }
    function m(e, t, n) {
      if (
        !o(
          "Ads3COCustomEventColumnsUtil",
        ).getIsAccountIn3COCustomEventColumnsSeparation() ||
        n == null ||
        !o("Ads3COCustomEventColumnsUtil").isChannelAmbiguousCustomEventName(t)
      )
        return null;
      var r = n.startsWith("app_custom_event."),
        a = n.startsWith("offsite_conversion.fb_pixel_custom.");
      return !r && !a
        ? null
        : r
          ? s._(/*BTDS*/ "", [s._param("appCustomEventColumnLabel", e)])
          : s._(/*BTDS*/ "", [s._param("webCustomEventColumnLabel", e)]);
    }
    ((l.attributionWindowsToAPIParam = e),
      (l.getCustomConversionFieldLabel = c),
      (l.getCustomEventFieldLabel = d));
  },
  226,
);
