__d(
  "AdsAppCustomConversionIdentityUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t, n;
      return (
        (e == null ? void 0 : e.pixel_id) != null ||
        (e == null ? void 0 : e.pixel_rule) != null ||
        (e == null ? void 0 : e.offline_conversion_data_set_id) != null ||
        (e == null ? void 0 : e.pixel_aggregation_rule) != null ||
        (e == null ? void 0 : e.omnichannel_object) != null ||
        (e == null ? void 0 : e.omnichannel_object_id) != null ||
        ((t =
          e == null || (n = e.post_conversions) == null ? void 0 : n.length) !=
        null
          ? t
          : 0) > 0
      );
    }
    function l(t) {
      return (
        (t == null ? void 0 : t.application_id) != null &&
        (t == null ? void 0 : t.custom_conversion_id) != null &&
        !e(t)
      );
    }
    function s(e) {
      var t,
        n = e.promoted_object;
      return l({
        application_id: n == null ? void 0 : n.application_id,
        custom_conversion_id: n == null ? void 0 : n.custom_conversion_id,
        pixel_id: n == null ? void 0 : n.pixel_id,
        pixel_rule: n == null ? void 0 : n.pixel_rule,
        pixel_aggregation_rule: n == null ? void 0 : n.pixel_aggregation_rule,
        offline_conversion_data_set_id:
          n == null ? void 0 : n.offline_conversion_data_set_id,
        omnichannel_object: n == null ? void 0 : n.omnichannel_object,
        omnichannel_object_id: n == null ? void 0 : n.omnichannel_object_id,
        post_conversions:
          n == null || (t = n.post_conversions) == null ? void 0 : t.toArray(),
      });
    }
    ((i.hasNonAppConversionSource = e),
      (i.hasAppCustomConversionTarget = l),
      (i.hasAppCustomConversionRecordTarget = s));
  },
  66,
);
