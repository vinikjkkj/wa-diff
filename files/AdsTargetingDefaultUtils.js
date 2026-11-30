__d(
  "AdsTargetingDefaultUtils",
  [
    "AdsCFDestinationUtils",
    "AdsCurrentUser",
    "AdsGeoTargetingUtils",
    "AdsUtils",
    "LocationConstants",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = o("AdsCFDestinationUtils").convertAPIDataToFields(e),
        a = [];
      if (n.destinationCityInfo) {
        var i,
          l,
          s,
          u,
          c = {
            key: (i = n.destinationCityInfo) == null ? void 0 : i.id,
            name: (l = n.destinationCityInfo) == null ? void 0 : l.name,
            radius: o("AdsGeoTargetingUtils").getDefaultGeoTargetingRadius(),
            distance_unit: o("LocationConstants").RadiusInfo.getLocalizedUnit(),
            country: (s = n.destinationCityInfo) == null ? void 0 : s.country,
            region_id:
              (u = n.destinationCityInfo) == null ? void 0 : u.region_id,
          };
        a.push(c);
      }
      var d = o("AdsGeoTargetingUtils").getDefaultGeoTargetingCountry(
          n,
          t,
          r("AdsCurrentUser").countryCode,
        ),
        m = a.length ? [] : d,
        p = {
          geoLocations: {
            countries: m,
            regions: [],
            cities: a,
            zips: [],
            custom_locations: [],
            geo_markets: [],
          },
          excludedGeoLocations: {},
          location_types: ["home", "recent"],
        };
      return o("AdsUtils").camelCaseToUnderscoreKeys(p);
    }
    l.getDefaultLocation = e;
  },
  98,
);
