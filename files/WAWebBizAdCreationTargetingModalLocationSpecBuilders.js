__d(
  "WAWebBizAdCreationTargetingModalLocationSpecBuilders",
  ["WAWebBizAdCreationTargetingModalLocationRadiusUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.key;
      if (t == null) return null;
      var n = o(
          "WAWebBizAdCreationTargetingModalLocationRadiusUtils",
        ).getDistanceUnitForCountry(e.countryCode),
        r = o(
          "WAWebBizAdCreationTargetingModalLocationRadiusUtils",
        ).calculateRadius(e.radiusInMeters, n),
        a = {
          distance_unit: n,
          key: t,
          radius: r,
          region_id: e.regionId != null ? e.regionId : "",
        };
      return (
        e.name != null && (a.name = e.name),
        e.countryCode != null && (a.country = e.countryCode),
        e.countryName != null && (a.country_name = e.countryName),
        e.region != null && (a.region = e.region),
        a
      );
    }
    function s(e) {
      var t = e.key;
      if (t == null) return null;
      var n = { key: t };
      return (
        e.name != null && (n.name = e.name),
        e.countryCode != null && (n.country = e.countryCode),
        e.countryName != null && (n.country_name = e.countryName),
        n
      );
    }
    function u(e) {
      var t = o(
          "WAWebBizAdCreationTargetingModalLocationRadiusUtils",
        ).getDistanceUnitForCountry(e.countryCode),
        n = o(
          "WAWebBizAdCreationTargetingModalLocationRadiusUtils",
        ).calculateRadius(e.radiusInMeters, t),
        r = { distance_unit: t, radius: n };
      return (
        e.latitude != null && (r.latitude = e.latitude),
        e.longitude != null && (r.longitude = e.longitude),
        e.name != null && (r.address_string = e.name),
        e.countryCode != null && (r.country = e.countryCode),
        r
      );
    }
    function c(e) {
      var t = e.key;
      if (t == null) return null;
      var n = { key: t };
      return (
        e.name != null && (n.name = e.name),
        e.countryCode != null && (n.country = e.countryCode),
        e.countryName != null && (n.country_name = e.countryName),
        e.region != null && (n.region = e.region),
        e.regionId != null && (n.region_id = e.regionId),
        n
      );
    }
    function d(e) {
      var t = e.key,
        n = e.regionId;
      if (t == null || n == null) return null;
      var r = { key: t, region_id: n };
      return (
        e.name != null && (r.name = e.name),
        e.countryCode != null && (r.country = e.countryCode),
        e.region != null && (r.region = e.region),
        r
      );
    }
    function m(e) {
      var t = e.key,
        n = e.regionId;
      if (t == null || n == null) return null;
      var r = { key: t, region_id: n };
      return (
        e.name != null && (r.name = e.name),
        e.countryCode != null && (r.country = e.countryCode),
        e.region != null && (r.region = e.region),
        r
      );
    }
    function p(t) {
      var n = {};
      return (
        t.forEach(function (t) {
          e: {
            if (t.type === "COUNTRY") {
              var r,
                o = (r = n.countries) != null ? r : [];
              (t.countryCode != null && o.push(String(t.countryCode)),
                (n.countries = o));
              break e;
            }
            if (t.type === "COUNTRY_GROUP") {
              t.key != null && (n.country_groups = _(n.country_groups, t.key));
              break e;
            }
            if (t.type === "CITY") {
              var a = e(t);
              a != null && (n.cities = _(n.cities, a));
              break e;
            }
            if (t.type === "REGION") {
              var i = s(t);
              i != null && (n.regions = _(n.regions, i));
              break e;
            }
            if (t.type === "PLACE" || t.type === "CUSTOM_LOCATION") {
              n.custom_locations = _(n.custom_locations, u(t));
              break e;
            }
            if (t.type === "ZIP") {
              var l = c(t);
              l != null && (n.zips = _(n.zips, l));
              break e;
            }
            if (t.type === "NEIGHBORHOOD") {
              var p = d(t);
              p != null && (n.neighborhoods = _(n.neighborhoods, p));
              break e;
            }
            if (t.type === "SUBCITY") {
              var f = m(t);
              f != null && (n.subcities = _(n.subcities, f));
              break e;
            }
            return;
          }
        }),
        n
      );
    }
    function _(e, t) {
      var n = e != null ? e : [];
      return (n.push(t), n);
    }
    l.convertLocationsToGeoLocations = p;
  },
  98,
);
