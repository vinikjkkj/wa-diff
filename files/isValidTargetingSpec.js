__d(
  "isValidTargetingSpec",
  ["fbt", "AdsYouthAdsAgeLimitEligibility", "LocationConstants", "immutable"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t,
        n = e instanceof r("immutable").Iterable ? e.toJS() : e;
      if (!n || Object.keys(n).length === 0) return !1;
      var a = n.geo_locations,
        i =
          a &&
          typeof a == "object" &&
          Object.keys(a).length > 0 &&
          !(
            Object.keys(a).length === 1 &&
            a[o("LocationConstants").LOCATION_EXPANSION] != null
          ),
        l =
          n.custom_audiences &&
          Array.isArray(n.custom_audiences) &&
          n.custom_audiences.length > 0,
        s =
          n.engagement_specs &&
          Array.isArray(n.engagement_specs) &&
          n.engagement_specs.length > 0,
        u =
          n.product_audience_specs &&
          Array.isArray(n.product_audience_specs) &&
          n.product_audience_specs.length > 0,
        c =
          n.flexible_spec != null &&
          Array.isArray(n.flexible_spec) &&
          n.flexible_spec.length > 0,
        d =
          n.place_page_set_ids &&
          Array.isArray(n.place_page_set_ids) &&
          n.place_page_set_ids.length > 0;
      if (!i && !l && !s && !u && !c && !d) return !1;
      if (
        n.targeting_automation &&
        n.targeting_automation.advantage_audience === 1 &&
        n.geo_locations &&
        Array.isArray((t = n.geo_locations) == null ? void 0 : t.countries)
      ) {
        var m = { countries: n.geo_locations.countries.map(String) };
        if (typeof n.age_min == "number")
          return !o("AdsYouthAdsAgeLimitEligibility").isYoungerThanAgeLimit(
            n.age_min,
            m,
          );
      }
      return !0;
    }
    ((e.errorMessage = s._(/*BTDS*/ "")), (l.default = e));
  },
  226,
);
