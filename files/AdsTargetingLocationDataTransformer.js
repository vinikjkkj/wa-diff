__d(
  "AdsTargetingLocationDataTransformer",
  [
    "invariant",
    "AdsCityRadiusRemovalQEUtils",
    "AdsTargetingDMAToComscoreMigrationUtils",
    "LocationConstants",
    "SearchableEntry",
    "adsObserveRuntimeType",
    "adsTargetingLocationGetCustomLocationKey",
    "flattenArray",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n, r, o, a, i) {
      var l = babelHelpers.extends(
        { region_id: String(t), region: n, country: r, country_name: o },
        e,
      );
      return (
        a != null && (l.city = a),
        i != null && (l.city_id = String(i)),
        l
      );
    }
    function u(e, t, n, r, a) {
      var i = e.custom_type;
      if (i === o("LocationConstants").CUSTOM_TYPE_MULTI_CITY)
        return babelHelpers.extends(
          {
            custom_type: i,
            min_population: e.min_population,
            max_population: e.max_population,
            country: e.country,
            country_group: e.country_group,
          },
          t,
        );
      var l = babelHelpers.extends(
        {
          address_string: e.name,
          country: a,
          country_name: e.country_name,
          latitude: Number(e.latitude),
          longitude: Number(e.longitude),
          radius:
            n || o("LocationConstants").RadiusInfo.getAddressDefaultRadius(r),
          distance_unit: o("LocationConstants").RadiusInfo.getLocalizedUnit(),
        },
        t,
      );
      return (
        e.region_id &&
          ((l.region_id = String(e.region_id)), (l.region = e.region)),
        e.primary_city_id &&
          ((l.primary_city_id = String(e.primary_city_id)),
          (l.primary_city = e.primary_city)),
        l
      );
    }
    function c(e, t, n, a) {
      r("observeRuntimeType")(
        e,
        "AdsTargetingLocationDataTransformer.entriesToDataStore.entries",
      );
      var i = o("LocationConstants").getEmptyLocations();
      return (
        e
          .filter(function (e) {
            var t = o("LocationConstants").getAsLocationType(e.getType());
            return t != null && i[t];
          })
          .forEach(function (e) {
            i[e.getType()].push(m(e.getAuxiliaryData() || {}, !1, t, n, a));
          }),
        i
      );
    }
    function d(e, t, n, r, o) {
      return (
        t && ((e.region_id = String(t)), (e.region = n)),
        r && ((e.primary_city_id = String(r)), (e.primary_city = o)),
        e
      );
    }
    function m(t, n, a, i, l) {
      r("observeRuntimeType")(
        t,
        "AdsTargetingLocationDataTransformer.searchDataToDataStore.data",
      );
      var c = t.type,
        m = t.region_id,
        p = t.country_code,
        _ = t.country_name,
        f = t.region,
        g = t.city,
        h = t.city_id,
        y = t.primary_city_id,
        C = { key: t.key, name: t.name, type: c },
        b = i ? i(c) : t.radius;
      switch (c) {
        case o("LocationConstants").COUNTRY_GROUPS:
          return babelHelpers.extends(
            { country_codes: t.country_codes, is_worldwide: t.is_worldwide },
            C,
          );
        case o("LocationConstants").COUNTRIES:
          return n ? C : t.key;
        case o("LocationConstants").REGIONS:
          return babelHelpers.extends({ country: p, country_name: _ }, C);
        case o("LocationConstants").CITIES: {
          var v = babelHelpers.extends(
            {
              country: p,
              country_name: _,
              radius:
                a === !1 &&
                (o(
                  "AdsCityRadiusRemovalQEUtils",
                ).isInCityRadiusRemovalQETreatment() ||
                  o("AdsCityRadiusRemovalQEUtils").isCityRadiusRemovalInEffect(
                    l,
                  ))
                  ? 0
                  : b ||
                    o("LocationConstants").RadiusInfo.getCityDefaultRadius(a),
              distance_unit:
                o("LocationConstants").RadiusInfo.getLocalizedUnit(),
            },
            C,
          );
          return (m && ((v.region_id = String(m)), (v.region = f)), v);
        }
        case o("LocationConstants").GEO_MARKETS:
          return babelHelpers.extends(
            {
              country: p,
              country_name: _,
              market_type: o(
                "AdsTargetingDMAToComscoreMigrationUtils",
              ).getMarketType(t.key),
            },
            C,
          );
        case o("LocationConstants").ELECTORAL_DISTRICTS:
        case o("LocationConstants").LARGE_GEO_AREAS:
        case o("LocationConstants").MEDIUM_GEO_AREAS:
        case o("LocationConstants").SMALL_GEO_AREAS:
        case o("LocationConstants").METRO_AREAS:
          return babelHelpers.extends(
            { region_id: String(m), region: f, country: p, country_name: _ },
            C,
          );
        case o("LocationConstants").LOCATION_CLUSTER_IDS:
          return babelHelpers.extends({}, C);
        case o("LocationConstants").POLITICAL_DISTRICTS:
          return babelHelpers.extends(
            { region_id: String(m), region: f, country: p, country_name: _ },
            C,
          );
        case o("LocationConstants").SUBCITIES:
        case o("LocationConstants").NEIGHBORHOODS:
        case o("LocationConstants").SUBNEIGHBORHOODS:
          return e(C, m, f, p, _, g, h);
        case o("LocationConstants").ZIPS:
          var S = babelHelpers.extends({ country: p, country_name: _ }, C);
          return d(S, m, f, y, t.primary_city);
        case o("LocationConstants").CUSTOM_LOCATIONS:
          return u(t, C, b, a, p);
        case o("LocationConstants").PLACES:
          var R = babelHelpers.extends(
            {
              category: t.category,
              country: p,
              country_name: _,
              radius:
                b || o("LocationConstants").RadiusInfo.getPlaceDefaultRadius(a),
              distance_unit:
                o("LocationConstants").RadiusInfo.getLocalizedUnit(),
            },
            C,
          );
          return d(R, m, f, y, t.primary_city);
        default:
          s(0, 42873, c);
      }
    }
    function p(e) {
      var t = e.normalized_address;
      return new (r("SearchableEntry"))({
        uniqueID: t,
        title: t,
        type: o("LocationConstants").CUSTOM_LOCATIONS,
        auxiliaryData: _(e),
      });
    }
    function _(e) {
      (r("observeRuntimeType")(
        e,
        "AdsTargetingLocationDataTransformer.geoCoderDataToSearchData.geo",
      ),
        o("adsObserveRuntimeType").adsObserveRuntimeType(
          "any_type:geo_geocoder_result",
          "GenericGeoLocationItem",
          e,
        ));
      var t = e.normalized_address,
        n = {
          type: o("LocationConstants").CUSTOM_LOCATIONS,
          latitude: Number(e.latitude),
          longitude: Number(e.longitude),
          key: t,
          name: t,
          country_code: e.country.key,
          country_name: e.country.name,
        },
        a = e.city;
      a && ((n.primary_city_id = String(a.key)), (n.primary_city = a.name));
      var i = e.region;
      i && ((n.region_id = String(i.key)), (n.region = i.name));
      var l = e.radius;
      return (
        l && (n.radius = l),
        r("observeRuntimeType")(
          n,
          "AdsTargetingLocationDataTransformer.geoCoderDataToSearchData.return",
        )
      );
    }
    function f(e, t, n) {
      (r("observeRuntimeType")(
        e,
        "AdsTargetingLocationDataTransformer.fillMetaInfoForLocations.locations",
      ),
        r("observeRuntimeType")(
          n,
          "AdsTargetingLocationDataTransformer.fillMetaInfoForLocations.countryAsObject",
        ),
        o("adsObserveRuntimeType").adsObserveRuntimeType(
          "any_type:geo_fill_meta_info_input",
          "GenericGeoLocationItem",
          e,
        ));
      var a = e || {},
        i = babelHelpers.extends({}, a);
      return (
        o("LocationConstants").locationTypes.forEach(function (e) {
          !a[e] ||
            !t[e] ||
            (i[e] = a[e].map(function (r) {
              var a;
              if (e === o("LocationConstants").COUNTRIES) {
                if (!n) return r;
                a = { key: r };
              } else if (
                ((a = typeof r == "string" ? { key: r } : r), !t[e][a.key])
              )
                return a;
              var i = babelHelpers.extends({}, t[e][a.key]);
              return (
                i.country_code && (i.country = i.country_code),
                (i.type = e),
                delete i.country_code,
                i.region_id
                  ? (i.region_id = String(i.region_id))
                  : (delete i.region_id, delete i.region),
                i.primary_city_id
                  ? (i.primary_city_id = String(i.primary_city_id))
                  : (delete i.primary_city_id, delete i.primary_city),
                (e === o("LocationConstants").CUSTOM_LOCATIONS ||
                  e === o("LocationConstants").PLACES) &&
                  i.latitude &&
                  i.longitude &&
                  ((i.latitude = Number(i.latitude)),
                  (i.longitude = Number(i.longitude))),
                babelHelpers.extends({}, a, i)
              );
            }));
        }),
        r("observeRuntimeType")(
          i,
          "AdsTargetingLocationDataTransformer.fillMetaInfoForLocations.return",
        )
      );
    }
    function g(e) {
      r("observeRuntimeType")(
        e,
        "AdsTargetingLocationDataTransformer.convertProxyDataToDataStore.proxyData",
      );
      var t = {};
      return (
        o("LocationConstants").locationTypes.forEach(function (e) {
          t[e] = [];
        }),
        e.forEach(function (e) {
          e.type === o("LocationConstants").COUNTRIES
            ? t[e.type].push(e.key)
            : t[e.type].push(e);
        }),
        r("observeRuntimeType")(
          t,
          "AdsTargetingLocationDataTransformer.convertProxyDataToDataStore.return",
        )
      );
    }
    function h(e) {
      r("observeRuntimeType")(
        e,
        "AdsTargetingLocationDataTransformer.convertKeyToString.locations",
      );
      var t = {};
      o("LocationConstants").locationTypes.forEach(function (n) {
        var a = e[n];
        a &&
          ((t[n] = []),
          a.forEach(function (e) {
            var a = null;
            if (n === o("LocationConstants").COUNTRIES) a = e;
            else if (n === o("LocationConstants").COUNTRY_GROUPS)
              a = { key: e };
            else {
              ((a = babelHelpers.extends({}, e)),
                n === o("LocationConstants").CITIES && (a.radius = e.radius),
                n === o("LocationConstants").CUSTOM_LOCATIONS &&
                  (a.key = r("adsTargetingLocationGetCustomLocationKey")(e)));
              var i = e.region_id;
              i && (a.region_id = String(i));
              var l = e.primary_city_id;
              l && (a.primary_city_id = String(l));
            }
            t[n].push(a);
          }));
      });
      var n = e.location_types;
      n && (t.location_types = n.slice());
      var a = e.location_expansion;
      return (
        a && (t.location_expansion = a),
        r("observeRuntimeType")(
          t,
          "AdsTargetingLocationDataTransformer.convertKeyToString.return",
        )
      );
    }
    function y(e) {
      return e.type === o("LocationConstants").COUNTRIES
        ? [
            new (r("SearchableEntry"))({
              uniqueID: e.id,
              title: e.name,
              type: o("LocationConstants").COUNTRIES,
              auxiliaryData: {
                country_code: e.id,
                country_name: e.name,
                key: e.id,
                name: e.name,
                supports_city: !0,
                supports_region: !0,
                type: o("LocationConstants").COUNTRIES,
                order: 0,
              },
            }),
          ]
        : e.id === o("LocationConstants").WORLDWIDE ||
            e.type === o("LocationConstants").COUNTRY_GROUPS
          ? [
              new (r("SearchableEntry"))({
                uniqueID: e.id,
                title: e.name,
                type: o("LocationConstants").COUNTRY_GROUPS,
                auxiliaryData: {
                  key: e.id,
                  name: e.name.toString(),
                  country_codes: e.geoLocations.countries,
                  supports_city: !0,
                  supports_region: !0,
                  is_worldwide: e.id == o("LocationConstants").WORLDWIDE,
                  type: o("LocationConstants").COUNTRY_GROUPS,
                  order: 0,
                },
              }),
            ]
          : null;
    }
    function C(e) {
      var t,
        n = y(e),
        o = (t = e.children) != null ? t : [];
      return (
        n ||
        r("flattenArray")(
          o.map(function (e) {
            return C(e);
          }),
        )
      );
    }
    ((l.entriesToDataStore = c),
      (l.searchDataToDataStore = m),
      (l.getSearchableEntryFromGeoCoder = p),
      (l.geoCoderDataToSearchData = _),
      (l.fillMetaInfoForLocations = f),
      (l.convertProxyDataToDataStore = g),
      (l.convertKeyToString = h),
      (l.getSearchableEntryFromBrowseListEntry = y),
      (l.convertToSearchableEntries = C));
  },
  98,
);
