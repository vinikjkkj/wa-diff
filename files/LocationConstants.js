__d(
  "LocationConstants",
  [
    "fbt",
    "AdsAPIObjectives",
    "AdsTargetingConstraints.experimental",
    "AdsTargetingLocationConstants.experimental",
    "CurrentLocale",
    "SearchableEntry",
    "gkx",
    "intlNumUtils",
    "keyMirror",
    "maybe",
    "qex",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = "km",
      d = "kilometer",
      m = "mi",
      p = "mile",
      _ = [1, 3, 5, 10, 15, 20, 25, 50],
      f = [1, 3, 5, 10, 15, 20, 25, 50, 100, 200, 500],
      g = [1, 3, 5, 10, 20, 25, 40, 70, 160, 320, 800],
      h = [1, 3, 5, 10, 20, 25, 40, 70],
      y = [0, 10, 25, 50],
      C = [0, 10, 25, 50, 100, 200, 500],
      b = [0, 20, 40, 70],
      v = [0, 20, 40, 70, 160, 320, 800],
      S = [1, 3, 5, 10, 15, 25, 30, 40, 50],
      R = [1, 3, 5, 10, 15, 25, 30, 40, 50, 100, 200, 500],
      L = [1, 5, 8, 16, 25, 40, 48, 64, 80],
      E = [1, 5, 8, 16, 25, 40, 48, 64, 80, 160, 320, 800],
      k = [0, 10, 15, 20, 25, 30, 40, 50],
      I = [0, 10, 15, 20, 25, 30, 40, 50, 100, 200, 500],
      T = [0, 16, 25, 32, 40, 48, 64, 80],
      D = [0, 16, 25, 32, 40, 48, 64, 80, 160, 320, 800],
      x = 10,
      $ = 17,
      P = 0.63,
      N = 1,
      M = 1,
      w = 1.6,
      A = 50,
      F = 500,
      O = 80,
      B = 800,
      W = 25,
      q = 50,
      U = 40,
      V = 80,
      H = 10,
      G = 16,
      z = 1,
      j = 25,
      K = 2,
      Q = 40,
      X = 1e3,
      Y = 5,
      J = 8,
      Z = 200,
      ee = 2500,
      te = 250,
      ne = 1e3,
      re = 2500,
      oe = 200,
      ae = 200,
      ie = 5e4,
      le = {
        countries: r("AdsTargetingConstraints.experimental").MAX_COUNTRIES,
        cities: te,
        medium_geo_areas: ne,
        regions: Z,
        geo_markets: ee,
        zips: re,
        custom_locations: oe,
        places: ae,
        location_cluster_ids: ie,
      },
      se = 0,
      ue = 1,
      ce = 2,
      de = 3,
      me = 3,
      pe = 6,
      _e = 8,
      fe = 11,
      ge = "COORDINATES_UNAVAILABLE",
      he = "worldwide",
      ye,
      Ce = {
        getSupportedRadii: function (t, n, r) {
          var e = n || Ce.getLocalizedUnit(),
            o = r != null ? r : Ce.isRadiusImprovementEnabled();
          return t === nt.LA_RADIUS_TYPE
            ? o
              ? e === p
                ? f
                : h
              : e === p
                ? _
                : g
            : o
              ? e === p
                ? C
                : v
              : e === p
                ? y
                : b;
        },
        getLocalizedUnit: function () {
          return ye || (r("CurrentLocale").get() === "en_US" ? p : d);
        },
        getLocalizedUnitFbt: function (t) {
          return (t || Ce.getLocalizedUnit()) === p
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
        },
        getCityMinRadius: function (t) {
          var e = t || Ce.getLocalizedUnit();
          return e === p ? x : $;
        },
        getAddressMinRadius: function (t) {
          var e = t || Ce.getLocalizedUnit();
          return e === p ? P : N;
        },
        getMinRadius: function (t, n) {
          return t === nt.CITIES || t === nt.CUSTOM_LOCATIONS || t === nt.PLACES
            ? t === nt.CITIES
              ? Ce.getCityMinRadius(n)
              : Ce.getAddressMinRadius(n)
            : 0;
        },
        getMaxRadius: function (t, n) {
          var e = n || Ce.getLocalizedUnit();
          if (t === !0) {
            var r = Ce.isRecommendedSetupRadiusEnabled();
            if (r) return e === p ? F : B;
          }
          return e === p ? A : O;
        },
        getCityDefaultRadius: function (t) {
          var e = Ce.getLocalizedUnit();
          return t === !0 && Ce.isRecommendedSetupRadiusEnabled()
            ? e === p
              ? q
              : V
            : e === p
              ? W
              : U;
        },
        getAddressDefaultRadius: function (t, n) {
          var e = n || Ce.getLocalizedUnit();
          return e === p ? H : G;
        },
        getPlaceDefaultRadius: function (t) {
          var e = Ce.getLocalizedUnit();
          return t === !0 && Ce.isRecommendedSetupRadiusEnabled()
            ? e === p
              ? j
              : Q
            : e === p
              ? z
              : K;
        },
        getLocationSetDefaultRadius: function (t) {
          var e = t || Ce.getLocalizedUnit();
          return e === p ? nt.DEFAULT_DISTANCE_MILES : nt.DEFAULT_DISTANCE_KM;
        },
        getSupportedRadiiByLocationType: function (t, n, r, o) {
          var e = Ce.getSupportedRadii(
              t,
              r,
              Ce.isRecommendedSetupRadiusEnabled(),
            ),
            a = Ce.getMinRadius(n),
            i = Ce.getMaxRadius(o);
          return e.filter(function (e) {
            return e >= a && e <= i;
          });
        },
        getBulkInputRadiusOptions: function (t, n) {
          if (t === nt.CITIES) {
            var e = Ce.isRecommendedSetupRadiusEnabled();
            return n === !0 && e
              ? Ce.getLocalizedUnit() === p
                ? I
                : D
              : Ce.getLocalizedUnit() === p
                ? k
                : T;
          } else if (t === nt.CUSTOM_LOCATIONS) {
            var r = Ce.isRecommendedSetupRadiusEnabled();
            return n === !0 && r
              ? Ce.getLocalizedUnit() === p
                ? R
                : E
              : Ce.getLocalizedUnit() === p
                ? S
                : L;
          }
          return [];
        },
        getDefaultRadius: function (t, n) {
          var e,
            r =
              ((e = {}),
              (e[nt.CITIES] = Ce.getCityDefaultRadius),
              (e[nt.PLACES] = Ce.getPlaceDefaultRadius),
              (e[nt.CUSTOM_LOCATIONS] = Ce.getAddressDefaultRadius),
              e),
            o = r[t];
          return o != null ? o(n) : 0;
        },
        setLocalizedUnit: function (t) {
          ye = t;
        },
        unsetLocalizedUnit: function () {
          ye = null;
        },
        MENU_ITEMS: (u = r("keyMirror"))({
          CURRENT_CITY: null,
          CITIES_IN_RADIUS: null,
          RADIUS_INPUT: null,
          SEPARATOR: null,
        }),
        isRecommendedSetupRadiusEnabled: function () {
          var e;
          return (e = r("qex")._("1568")) != null ? e : !1;
        },
        isRadiusImprovementEnabled: function () {
          return (
            r("gkx")("18019") ||
            r("gkx")("18020") ||
            r("gkx")("19714") ||
            r("gkx")("18021")
          );
        },
      },
      be = {
        getMinPopulationForCountry: function () {
          return r("AdsTargetingLocationConstants.experimental")
            .minPopulationThresholdForCountries;
        },
        getMinPopulationForCountryGroup: function () {
          return r("AdsTargetingLocationConstants.experimental")
            .minPopulationThresholdForCountryGroups;
        },
        getMaxPopulation: function () {
          return r("AdsTargetingLocationConstants.experimental")
            .maxPopulationThreshold;
        },
        getPopulationRangesForCountry: function () {
          return r("AdsTargetingLocationConstants.experimental")
            .populationRanges.filter(function (e) {
              return (
                e >= be.getMinPopulationForCountry() &&
                e <= be.getMaxPopulation()
              );
            })
            .slice();
        },
        getPopulationRangesForCountryGroup: function () {
          return r("AdsTargetingLocationConstants.experimental")
            .populationRanges.filter(function (e) {
              return (
                e >= be.getMinPopulationForCountryGroup() &&
                e <= be.getMaxPopulation()
              );
            })
            .slice();
        },
        getMaxPopulationFormat: function () {
          return s._(/*BTDS*/ "");
        },
        getFormattedPopulation: function (t) {
          return t === be.getMaxPopulation()
            ? be.getMaxPopulationFormat()
            : t % 1e6 === 0
              ? s._(/*BTDS*/ "", [
                  s._param("population count", t / 1e6, [0, t / 1e6]),
                ])
              : s._(/*BTDS*/ "", [
                  s._param(
                    "population count",
                    r("intlNumUtils").formatNumberWithThousandDelimiters(t, 0),
                    [0, t],
                  ),
                ]);
        },
        MENU_ITEMS: u({ POPULATION_INPUT: null }),
      };
    function ve(e) {
      return e == null || e === 0 || e < me
        ? se
        : e < pe
          ? ue
          : e < _e
            ? ce
            : de;
    }
    var Se =
      ((e = {}),
      (e[se] = 1),
      (e[ue] = me + 1),
      (e[ce] = pe + 1),
      (e[de] = _e + 1),
      e);
    function Re(e) {
      var t;
      return (t = Se[e]) != null ? t : fe + 1;
    }
    function Le(e) {
      return e == null || e === 0 || e < me
        ? me + 1
        : e < pe
          ? pe + 1
          : e < _e
            ? _e + 1
            : e < fe
              ? fe + 1
              : e + 2;
    }
    function Ee(e) {
      var t;
      return (t = le[e]) != null ? t : 0;
    }
    function ke(e) {
      nt.DEFAULT_LOCATION_TYPES = e;
    }
    function Ie(e) {
      switch (e) {
        case nt.COUNTRY_GROUP:
          return nt.COUNTRY_GROUPS;
        case nt.COUNTRY:
          return nt.COUNTRIES;
        case nt.CITY:
          return nt.CITIES;
        case nt.REGION:
          return nt.REGIONS;
        case nt.GEO_MARKET:
          return nt.GEO_MARKETS;
        case nt.LARGE_GEO_AREA:
          return nt.LARGE_GEO_AREAS;
        case nt.MEDIUM_GEO_AREA:
          return nt.MEDIUM_GEO_AREAS;
        case nt.SMALL_GEO_AREA:
          return nt.SMALL_GEO_AREAS;
        case nt.METRO_AREA:
          return nt.METRO_AREAS;
        case nt.SUBCITY:
          return nt.SUBCITIES;
        case nt.NEIGHBORHOOD:
          return nt.NEIGHBORHOODS;
        case nt.SUBNEIGHBORHOOD:
          return nt.SUBNEIGHBORHOODS;
        case nt.LOCATION_CLUSTER_ID:
          return nt.LOCATION_CLUSTER_IDS;
        case nt.ELECTORAL_DISTRICT:
          return nt.ELECTORAL_DISTRICTS;
        case nt.POLITICAL_DISTRICT:
          return nt.POLITICAL_DISTRICTS;
        case nt.ZIP:
          return nt.ZIPS;
        case nt.CUSTOM_LOCATION:
          return nt.CUSTOM_LOCATIONS;
        case nt.PLACE:
          return nt.PLACES;
        case nt.COUNTRY_GROUPS:
        case nt.COUNTRIES:
        case nt.CITIES:
        case nt.REGIONS:
        case nt.GEO_MARKETS:
        case nt.LARGE_GEO_AREAS:
        case nt.MEDIUM_GEO_AREAS:
        case nt.SMALL_GEO_AREAS:
        case nt.METRO_AREAS:
        case nt.SUBCITIES:
        case nt.NEIGHBORHOODS:
        case nt.SUBNEIGHBORHOODS:
        case nt.ELECTORAL_DISTRICTS:
        case nt.POLITICAL_DISTRICTS:
        case nt.ZIPS:
        case nt.CUSTOM_LOCATIONS:
        case nt.LOCATION_CLUSTER_IDS:
        case nt.PLACES:
          return e;
        default:
          return nt.UNKNOWN;
      }
    }
    function Te(e) {
      switch (e) {
        case nt.COUNTRY_GROUPS:
          return nt.COUNTRY_GROUP;
        case nt.COUNTRIES:
          return nt.COUNTRY;
        case nt.CITIES:
          return nt.CITY;
        case nt.REGIONS:
          return nt.REGION;
        case nt.GEO_MARKETS:
          return nt.GEO_MARKET;
        case nt.LARGE_GEO_AREAS:
          return nt.LARGE_GEO_AREA;
        case nt.MEDIUM_GEO_AREAS:
          return nt.MEDIUM_GEO_AREA;
        case nt.SMALL_GEO_AREAS:
          return nt.SMALL_GEO_AREA;
        case nt.METRO_AREAS:
          return nt.METRO_AREA;
        case nt.SUBCITIES:
          return nt.SUBCITY;
        case nt.NEIGHBORHOODS:
          return nt.NEIGHBORHOOD;
        case nt.SUBNEIGHBORHOODS:
          return nt.SUBNEIGHBORHOOD;
        case nt.ELECTORAL_DISTRICTS:
          return nt.ELECTORAL_DISTRICT;
        case nt.POLITICAL_DISTRICTS:
          return nt.POLITICAL_DISTRICT;
        case nt.ZIPS:
          return nt.ZIP;
        case nt.CUSTOM_LOCATIONS:
          return nt.CUSTOM_LOCATION;
        case nt.LOCATION_CLUSTER_ID:
          return nt.LOCATION_CLUSTER_ID;
        case nt.PLACES:
          return nt.PLACE;
        case nt.COUNTRY_GROUP:
        case nt.COUNTRY:
        case nt.CITY:
        case nt.REGION:
        case nt.GEO_MARKET:
        case nt.LARGE_GEO_AREA:
        case nt.MEDIUM_GEO_AREA:
        case nt.SMALL_GEO_AREA:
        case nt.METRO_AREA:
        case nt.SUBCITY:
        case nt.NEIGHBORHOOD:
        case nt.SUBNEIGHBORHOOD:
        case nt.ELECTORAL_DISTRICT:
        case nt.POLITICAL_DISTRICT:
        case nt.ZIP:
        case nt.CUSTOM_LOCATION:
        case nt.PLACE:
          return e;
        default:
          return nt.UNKNOWN;
      }
    }
    function De(e) {
      switch (e) {
        case nt.COUNTRY_GROUPS:
        case nt.COUNTRIES:
        case nt.CITIES:
        case nt.REGIONS:
        case nt.GEO_MARKETS:
        case nt.LARGE_GEO_AREAS:
        case nt.MEDIUM_GEO_AREAS:
        case nt.SMALL_GEO_AREAS:
        case nt.METRO_AREAS:
        case nt.SUBCITIES:
        case nt.NEIGHBORHOODS:
        case nt.SUBNEIGHBORHOODS:
        case nt.ELECTORAL_DISTRICTS:
        case nt.POLITICAL_DISTRICTS:
        case nt.ZIPS:
        case nt.CUSTOM_LOCATIONS:
        case nt.LOCATION_CLUSTER_IDS:
        case nt.PLACES:
          return e;
      }
      return null;
    }
    function xe() {
      return {
        country_groups: [],
        countries: [],
        regions: [],
        geo_markets: [],
        cities: [],
        electoral_districts: [],
        political_districts: [],
        zips: [],
        custom_locations: [],
        places: [],
        large_geo_areas: [],
        medium_geo_areas: [],
        small_geo_areas: [],
        metro_areas: [],
        subcities: [],
        neighborhoods: [],
        subneighborhoods: [],
        location_cluster_ids: [],
      };
    }
    function $e() {
      return nt.DEFAULT_LOCATION_TYPES;
    }
    function Pe() {
      var e;
      return [
        (e = r("AdsAPIObjectives")).APP_INSTALLS,
        e.MOBILE_APP_ENGAGEMENT,
        e.MOBILE_APP_INSTALLS,
        e.CONVERSIONS,
        e.PRODUCT_CATALOG_SALES,
      ];
    }
    var Ne = "country_groups",
      Me = "countries",
      we = "regions",
      Ae = "geo_markets",
      Fe = "cities",
      Oe = "electoral_districts",
      Be = "political_districts",
      We = "zips",
      qe = "custom_locations",
      Ue = "places",
      Ve = "large_geo_areas",
      He = "medium_geo_areas",
      Ge = "small_geo_areas",
      ze = "metro_areas",
      je = "subcities",
      Ke = "neighborhoods",
      Qe = "subneighborhoods",
      Xe = "location_cluster_ids",
      Ye = [
        Ne,
        Me,
        we,
        Ae,
        Fe,
        Oe,
        Be,
        We,
        qe,
        Ue,
        Ve,
        He,
        Ge,
        ze,
        je,
        Ke,
        Qe,
        Xe,
      ],
      Je = Ye.concat(["location_types", "location_expansion"]),
      Ze = {
        AGGREGATION_RADIUS: 10,
        LARGE_CLUSTER_THRESHOLD: 1e3,
        MEDIUM_CLUSTER_THRESHOLD: 500,
        SMALL_CLUSTER_THRESHOLD: 100,
        MAX_LOCATIONS_SIZE: 1e3,
        MIN_ZOOM_LEVEL_FOR_FILTERING: 3,
      },
      et = "__NO_RESULTS_FOUND__",
      tt = "unknown",
      nt = {
        Aggregation: Ze,
        LOCATION_EXPANSION: "location_expansion",
        LOCATION_EXPANSION_NOT_ALLOWED: 0,
        COUNTRY_GROUP: "country_group",
        COUNTRY_GROUPS: Ne,
        COUNTRY: "country",
        COUNTRIES: Me,
        CUSTOM_LOCATION: "custom_location",
        CUSTOM_LOCATIONS: qe,
        DMA: "DMA",
        COMSCORE_MARKET: "COMSCORE_MARKET",
        GEO_MARKET: "geo_market",
        GEO_MARKETS: Ae,
        REGION: "region",
        REGIONS: we,
        CITY: "city",
        CITIES: Fe,
        ELECTORAL_DISTRICT: "electoral_district",
        ELECTORAL_DISTRICTS: Oe,
        POLITICAL_DISTRICT: "political_district",
        POLITICAL_DISTRICTS: Be,
        ZIP: "zip",
        ZIPS: We,
        LARGE_GEO_AREA: "large_geo_area",
        LARGE_GEO_AREAS: Ve,
        MEDIUM_GEO_AREA: "medium_geo_area",
        MEDIUM_GEO_AREAS: He,
        SMALL_GEO_AREA: "small_geo_area",
        SMALL_GEO_AREAS: Ge,
        METRO_AREA: "metro_area",
        METRO_AREAS: ze,
        SUBCITY: "subcity",
        SUBCITIES: je,
        NEIGHBORHOOD: "neighborhood",
        NEIGHBORHOODS: Ke,
        SUBNEIGHBORHOOD: "subneighborhood",
        SUBNEIGHBORHOODS: Qe,
        PLACE: "place",
        PLACES: Ue,
        LOCATION_CLUSTER_ID: "location_cluster_id",
        LOCATION_CLUSTER_IDS: Xe,
        LA_RADIUS_TYPE: "LA_RADIUS_TYPE",
        CUSTOM_TYPE_MULTI_CITY: "multi_city",
        locationTypes: Ye,
        locationTypesWithSource: Je,
        UNKNOWN: tt,
        RadiusInfo: Ce,
        MultiCityPopulationInfo: be,
        SAVED_LOCATIONS: "saved_locations",
        MAX_SAVED_LOCATIONS_ALLOWED: r(
          "AdsTargetingLocationConstants.experimental",
        ).maxSavedLocationsAllowed,
        KILOMETER_SYMBOL: c,
        KILOMETER_UNIT: d,
        MILE_SYMBOL: m,
        MILE_UNIT: p,
        BULK_INPUT_ADDRESS_RADIUS_MILES: S,
        BULK_INPUT_ADDRESS_RADIUS_IMPROVED_MILES: R,
        BULK_INPUT_ADDRESS_RADIUS_KILOMETERS: L,
        BULK_INPUT_ADDRESS_RADIUS_IMPROVED_KILOMETERS: E,
        BULK_INPUT_CITY_RADIUS_MILES: k,
        BULK_INPUT_CITY_RADIUS_IMPROVED_MILES: I,
        BULK_INPUT_CITY_RADIUS_KILOMETERS: T,
        BULK_INPUT_CITY_RADIUS_IMPROVED_KILOMETERS: D,
        STORE_VISITS_MIN_AUDIENCE: X,
        STORE_VISITS_MIN_RADIUS_MILE: Y,
        STORE_VISITS_MIN_RADIUS_KILOMETER: J,
        ADDRESS_MIN_RADIUS_MILE: P,
        ADDRESS_MIN_RADIUS_KILOMETER: N,
        ADDRESS_MIN_RADIUS_MILE_V2: M,
        ADDRESS_MIN_RADIUS_KILOMETER_V2: w,
        COUNTRY_TREE_LEVEL: se,
        REGION_TREE_LEVEL: ue,
        CITY_TREE_LEVEL: ce,
        LOCATION_TREE_LEVEL: de,
        TYPE_ALL: "home,recent",
        TYPE_HOME: "home",
        TYPE_RECENT: "recent",
        TYPE_TRAVELING: "travel_in",
        TYPE_FREQUENTLY_IN: "frequently_in",
        DEFAULT_AUDIENCE_SIZE: "500000",
        DEFAULT_DISTANCE_KM: "18",
        DEFAULT_DISTANCE_MILES: "11",
        MAX_MILES_DISTANCE_SIZE: 50,
        DEFAULT_LOCATION_TYPES: ["home", "recent", "frequently_in"],
        DEFAULT_EXCLUSION_LOCATION_TYPES: ["home"],
        DEFAULT_EXCLUSION_LOCATION_TYPES_V2: ["home", "recent"],
        DEFAULT_DYNAMIC_LOCAL_AWARENESS_LOCATION_TYPES: ["recent"],
        getDynamicLocalAwarenessDefaultLocationTypes: $e,
        setDefaultLocationTypes: ke,
        getPluralLocationType: Ie,
        getSingularLocationType: Te,
        getAsLocationType: De,
        getEmptyLocations: xe,
        getMaxTargetLocationsCount: Ee,
        getTreeDepthForZoomLevel: ve,
        getZoomLevelForTreeDepth: Re,
        getNextZoomRangeStart: Le,
        getAllowedObjectivesForGlobalTargeting: Pe,
        CLEAR_WARNING: "clear_warning",
        INCLUDE: "include",
        EXCLUDE: "exclude",
        WORLDWIDE: he,
        MAX_COUNTRIES: r("AdsTargetingConstraints.experimental").MAX_COUNTRIES,
        MAP_DEFAULT_HEIGHT: 230,
        COUNTRIES_WITH_ZIP_TARGETING: r(
          "AdsTargetingLocationConstants.experimental",
        ).CountriesWithPostalCodeTargeting,
        REPORT_OPTIONS: u({
          SHAPE_WRONG: null,
          SHAPE_MISSING: null,
          NAME_WRONG: null,
          OTHER: null,
        }),
        LIST_ITEM_STATE: u({
          MENU: null,
          HIDE: null,
          REPORT: null,
          COMPLETE: null,
        }),
        NOTICE_TYPES: u({
          hasDropPinFailed: null,
          hasNoInclusion: null,
          hasNoPolygon: null,
          hasTooManyLocations: null,
          hasTooManyCountriesForMap: null,
          hasDuplicates: null,
          hasTooManyCountries: null,
          hasReplacedLocations: null,
          hasInvalidExclude: null,
          hasValidLocations: null,
          hasInvalidLocationNames: null,
          hasSuggestedLocation: null,
          isSavedLocationCreated: null,
          isSavedLocationDeleted: null,
          isSavedLocationUpdated: null,
          isSavedLocationDeletedFailed: null,
          hasSavedLocationLoadFailed: null,
        }),
        BULK_INPUT_VIEW_STATE: u({
          INPUT_VIEW: null,
          HIDE_VIEW: null,
          VALIDATING_VIEW: null,
          REVIEW_VIEW: null,
          UPDATING_SAVED_LOCATION: null,
          LOADING_LOCATION_CLUSTER_VIEW: null,
          LOCATION_CLUSTER_CREATION_ERROR_VIEW: null,
        }),
        SAVED_LOCATION_VIEW_STATE: u({
          NAME_INPUT_VIEW: null,
          NAME_SAVING_VIEW: null,
          DELETE_VIEW: null,
          DELETE_SPINNER_VIEW: null,
          HIDE_VIEW: null,
        }),
        BULK_INPUT_FORMAT_STATE: u({
          CORRECT: null,
          ERROR_EXCEED_MAX_LOCATIONS: null,
        }),
        BULK_INUT_REVIEW_TABLE_KEY: u({
          TOTAL: null,
          VALID: null,
          INVALID: null,
        }),
        BULK_INUT_GEO_MARKET_INPUT_FORMAT: u({ CODE: null, NAME: null }),
        BULK_INUT_ROW_DATA_KEYS: [
          "valid",
          "key",
          "name",
          "primary_city",
          "region",
          "country_name",
        ],
        BULK_INPUT_DOWNLOAD_OPTIONS: u({
          ALL: null,
          MATCHED: null,
          UNMATCHED: null,
        }),
        BULK_INUT_ROW_DATA_KEY_INDEX_MAP: {},
        SUGGESTED_COUNTRY_GROUPS_KEYS: [
          "asia",
          "africa",
          "europe",
          "north_america",
          "south_america",
          "oceania",
          "caribbean",
          "central_america",
          "worldwide",
        ],
        SUGGEST_LOCATION_COUNTRIES_THRESHOLD: r(
          "AdsTargetingLocationConstants.experimental",
        ).SuggestRegionsCountryThreshold,
        SUGGEST_MULTI_CITY_LOCATIONS_COUNTRIES: 3,
        SUGGEST_MULTI_CITY_LOCATIONS_COUNTRY_GROUPS: 5,
        LOCATION_COORDINATES_UNAVAILABLE: ge,
        LOCATION_TYPES_SUPPORTED_FOR_SAVED_LOCATIONS: new Set(),
        NO_RESULTS_ID: et,
        NO_RESULTS_ENTRY: new (r("SearchableEntry"))({
          title: s._(/*BTDS*/ ""),
          uniqueID: et,
          auxiliaryData: o("maybe").None,
        }),
      };
    (nt.BULK_INUT_ROW_DATA_KEYS.forEach(function (e, t) {
      nt.BULK_INUT_ROW_DATA_KEY_INDEX_MAP[e] = t;
    }),
      (nt.LOCATION_TYPES_SUPPORTED_FOR_SAVED_LOCATIONS = new Set([
        "countries",
        "regions",
        "cities",
        "zips",
        "geo_markets",
        "custom_locations",
      ])),
      (i.exports = nt));
  },
  162,
);
