__d(
  "AdsGeoTargetingUtils",
  ["AdsCurrentUser", "AdsGraphAPI", "LocationConstants", "Promise", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "US",
      u = 50,
      c = 18,
      d = 65;
    function m() {
      return u;
    }
    function p(e, t, n) {
      var r,
        o = t != null ? t : n !== "" ? n : s,
        a =
          e.destinationCityInfo != null &&
          (r = e.destinationCityInfo.country) != null
            ? r
            : o;
      return [a];
    }
    function _(t, a) {
      return o("AdsGraphAPI")
        .get(i.id)
        .search("adradiussuggestion")
        .get({
          latitude: t.latitude,
          longitude: t.longitude,
          distance_unit:
            a || o("LocationConstants").RadiusInfo.getLocalizedUnit(),
        })
        .then(function (t) {
          var o = t.data[0];
          return !o || !o.suggested_radius
            ? (e || (e = n("Promise"))).reject(
                r("err")("Could not fetch suggested radius"),
              )
            : {
                suggestedRadius: o.suggested_radius,
                distanceUnit: o.distance_unit,
              };
        });
    }
    function f(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _,
        f,
        g,
        h,
        y,
        C,
        b,
        v,
        S,
        R,
        L,
        E,
        k,
        I,
        T,
        D,
        x,
        $,
        P,
        N = e == null ? void 0 : e.geo_locations;
      if (N == null) return [];
      var M = [].concat(
        (t = N.countries) != null ? t : [],
        (n = N.country_groups) != null ? n : [],
        (r =
          (o = N.cities) == null
            ? void 0
            : o.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? r
          : [],
        (a =
          (i = N.custom_locations) == null
            ? void 0
            : i.map(function (e) {
                return e.country;
              })) != null
          ? a
          : [],
        (l =
          (s = N.electoral_districts) == null
            ? void 0
            : s.map(function (e) {
                return e.country;
              })) != null
          ? l
          : [],
        (u =
          (c = N.geo_markets) == null
            ? void 0
            : c.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? u
          : [],
        (d =
          (m = N.places) == null
            ? void 0
            : m.map(function (e) {
                return e.country;
              })) != null
          ? d
          : [],
        (p =
          (_ = N.political_districts) == null
            ? void 0
            : _.map(function (e) {
                return e.country;
              })) != null
          ? p
          : [],
        (f =
          (g = N.large_geo_areas) == null
            ? void 0
            : g.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? f
          : [],
        (h =
          (y = N.medium_geo_areas) == null
            ? void 0
            : y.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? h
          : [],
        (C =
          (b = N.small_geo_areas) == null
            ? void 0
            : b.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? C
          : [],
        (v =
          (S = N.metro_areas) == null
            ? void 0
            : S.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? v
          : [],
        (R =
          (L = N.subcities) == null
            ? void 0
            : L.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? R
          : [],
        (E =
          (k = N.neighborhoods) == null
            ? void 0
            : k.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? E
          : [],
        (I =
          (T = N.subneighborhoods) == null
            ? void 0
            : T.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? I
          : [],
        (D =
          (x = N.regions) == null
            ? void 0
            : x.map(function (e) {
                return e == null ? void 0 : e.country;
              })) != null
          ? D
          : [],
        ($ =
          (P = N.zips) == null
            ? void 0
            : P.map(function (e) {
                return e.country;
              })) != null
          ? $
          : [],
      );
      return M.filter(Boolean);
    }
    function g(e) {
      var t = e == null ? void 0 : e.geo_locations;
      return t == null
        ? !1
        : Object.entries(t).some(function (e) {
            var t = e[0],
              n = e[1];
            return t !== "countries" && n != null;
          });
    }
    function h(e, t) {
      var n = f(e),
        o = p(
          { destinationCityInfo: null },
          t,
          r("AdsCurrentUser").countryCode,
        ),
        a = g(e),
        i = !1;
      n.forEach(function (e) {
        !o.includes(e) && e != null && (i = !0);
      });
      var l = !1;
      return (
        (e == null ? void 0 : e.age_range) != null &&
          (e == null ? void 0 : e.age_range.length) > 1 &&
          (l =
            (e == null ? void 0 : e.age_range[0]) !== c ||
            (e == null ? void 0 : e.age_range[1]) !== d),
        !!(
          i ||
          a ||
          (e == null ? void 0 : e.age_max) !== d ||
          (e == null ? void 0 : e.age_min) !== c ||
          l ||
          (e == null ? void 0 : e.custom_audiences) != null ||
          (e == null ? void 0 : e.excluded_custom_audiences) != null ||
          (e == null ? void 0 : e.targeting_relaxation_types) != null ||
          (e == null ? void 0 : e.genders) != null
        )
      );
    }
    ((l.getDefaultGeoTargetingRadius = m),
      (l.getDefaultGeoTargetingCountry = p),
      (l.fetchSuggestedRadius = _),
      (l.getCountriesFromGQLTargetingObject = f),
      (l.getIsEditedFromDefaultTargeting = h));
  },
  98,
);
