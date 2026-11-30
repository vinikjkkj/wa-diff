__d(
  "AdsAppCustomConversionCampaignUtils",
  ["AdsAPIObjectives", "AdsAPIOptimizationGoals", "ads-app-platforms"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        o,
        a,
        i,
        l,
        s,
        u,
        c,
        d = e.promoted_object;
      return (
        e.optimization_goal ===
          r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS &&
        (d == null ? void 0 : d.application_id) === t &&
        (d == null ? void 0 : d.pixel_id) == null &&
        (d == null ? void 0 : d.pixel_rule) == null &&
        (d == null ? void 0 : d.pixel_aggregation_rule) == null &&
        (d == null ? void 0 : d.offline_conversion_data_set_id) == null &&
        (d == null ? void 0 : d.omnichannel_object) == null &&
        (d == null ? void 0 : d.omnichannel_object_id) == null &&
        ((n =
          d == null || (o = d.post_conversions) == null ? void 0 : o.size) !=
        null
          ? n
          : 0) === 0 &&
        (d == null ? void 0 : d.product_set_id) == null &&
        (d == null ? void 0 : d.optimization_product_set_id) == null &&
        (d == null ? void 0 : d.dataset_split_id) == null &&
        ((a =
          d == null || (i = d.dataset_split_ids) == null ? void 0 : i.size) !=
        null
          ? a
          : 0) === 0 &&
        ((l =
          d == null || (s = d.dataset_split_specs) == null ? void 0 : s.size) !=
        null
          ? l
          : 0) === 0 &&
        ((u =
          d == null || (c = d.custom_attribution_source_ids) == null
            ? void 0
            : c.size) != null
          ? u
          : 0) === 0
      );
    }
    function s(e, t, n, a, i) {
      return (
        t != null &&
        t !== r("AdsAPIObjectives").NONE &&
        e === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS &&
        !a &&
        !i &&
        (n === o("ads-app-platforms").MOBILE_STORE.GOOGLE_PLAY ||
          (n === o("ads-app-platforms").MOBILE_STORE.ITUNES &&
            t === r("AdsAPIObjectives").APP_INSTALLS))
      );
    }
    ((l.isAppCustomConversionAssignmentCompatible = e),
      (l.isAppCustomConversionCampaignSupported = s));
  },
  98,
);
