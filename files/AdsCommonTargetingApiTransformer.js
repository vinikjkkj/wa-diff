__d(
  "AdsCommonTargetingApiTransformer",
  [
    "AddressPart",
    "AdsAPISpec",
    "AdsCommonTargetingLatLonUtils",
    "AdsCustomAudienceApiWhitelist",
    "AdsFlexibleTargetingConstants",
    "AdsMobileDeviceTypes",
    "AdsTargetingAdvancedDemoConstants",
    "AdsTargetingLocationDataTransformer",
    "AdsUtils",
    "AdsValidationConsts",
    "LocationConstants",
    "ads-app-platforms",
    "ads-mobile-operating-systems",
    "ads-mobile-platforms",
    "adsObserveRuntimeType",
    "adsTargetingLocationGetLocationsCount",
    "trimObject",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Map(),
      c = "2.0",
      d = "2.0",
      m = "10.0";
    function p(e) {
      return e;
    }
    function _(e, t, n) {
      var r = {};
      return ((r[t] = e[o("AdsUtils").underscoreKey(t)] || n), r);
    }
    function f(e) {
      return o("AdsCustomAudienceApiWhitelist").applyCustomAudienceWhitelist(e);
    }
    var g = {
      ageMax: r("AdsValidationConsts").maxAge,
      ageMin: r("AdsValidationConsts").minAgeDefault,
      fbDealID: null,
      genders: [],
      customAudiences: [],
      prospectingAudience: {},
      directInstallDevices: null,
      dynamicAudienceIds: [],
      excludedPublisherCategories: [],
      excludedPublisherListIDs: [],
      excludedCustomAudiences: [],
      excludedDynamicAudienceIds: [],
      interestedIn: [],
      mobileDevices: [],
      wifiOnly: !1,
      educationMajors: [],
      educationSchools: [],
      maxGradYear: r("AdsTargetingAdvancedDemoConstants").graduationYearBounds
        .maxGraduationYear,
      minGradYear: r("AdsTargetingAdvancedDemoConstants").graduationYearBounds
        .minGraduationYear,
      workEmployers: [],
      flexibleSpec: [
        { type: r("AdsFlexibleTargetingConstants").ITEM_TYPE.INCLUDE_ANY },
      ],
    };
    function h(e, t) {
      var n = t.ageMinLimit || r("AdsValidationConsts").minAge;
      return Math.max(e, n);
    }
    function y(e, t, n, r, a, i, l) {
      if (!e) return [];
      var s, u;
      if (e === o("ads-mobile-operating-systems").operatingSystems.IOS)
        ((s = !t && n ? c : t), (u = n));
      else if (e === o("ads-mobile-operating-systems").operatingSystems.ANDROID)
        ((s = !r && a ? d : r), (u = a));
      else if (
        e === o("ads-mobile-operating-systems").operatingSystems.WINDOWS
      ) {
        var p = i == null ? void 0 : i.toString();
        (p != null && p.indexOf(",") >= 0 && (p = p.split(",")[0]),
          (s = !i && l ? m : p),
          (u = l));
      }
      u === "None" && (u = null);
      var _ = s ? e + "_ver_" + s + (u ? "_to_" + u : "_and_above") : e;
      return [_];
    }
    function C(e) {
      var t = e.user_os || [],
        n = { userOs: t };
      return (
        t.forEach(function (e) {
          var t = null,
            r = null;
          if (e.indexOf("_ver_") >= 0) {
            var a = e.split("_ver_")[1];
            t = a.split("_")[0];
            var i = a.split("_")[2];
            i !== "above" && (r = i);
          }
          var l = o("ads-app-platforms").getMobileOperatingSystemFromUserOS(e);
          l === o("ads-mobile-operating-systems").operatingSystems.IOS
            ? ((n.mobileOperatingSystem = o(
                "ads-mobile-operating-systems",
              ).operatingSystems.IOS),
              (n.minIosVersion = t),
              (n.maxIosVersion = r))
            : l === o("ads-mobile-operating-systems").operatingSystems.ANDROID
              ? ((n.mobileOperatingSystem = o(
                  "ads-mobile-operating-systems",
                ).operatingSystems.ANDROID),
                (n.minAndroidVersion = t),
                (n.maxAndroidVersion = r))
              : l === o("ads-mobile-operating-systems").operatingSystems.WINDOWS
                ? ((n.mobileOperatingSystem = o(
                    "ads-mobile-operating-systems",
                  ).operatingSystems.WINDOWS),
                  (n.minWindowsVersion = t),
                  (n.maxWindowsVersion = r))
                : (n.mobileOperatingSystem = null);
        }),
        n
      );
    }
    function b(e, t) {
      var n = t || [];
      return e === o("ads-mobile-operating-systems").operatingSystems.IOS
        ? n.filter(o("ads-mobile-platforms").isIosDevice)
        : e === o("ads-mobile-operating-systems").operatingSystems.ANDROID
          ? n.filter(o("ads-mobile-platforms").isAndroidDevice)
          : [];
    }
    function v(e) {
      var t = r("AdsMobileDeviceTypes"),
        n = e.user_device || [];
      return (
        n.length || (n = [t.IPAD, t.IPOD, t.IPHONE]),
        { mobileDevices: n }
      );
    }
    function S(e, t) {
      var n = {};
      return ((n[t] = e[o("AdsUtils").underscoreKey(t)]), n);
    }
    function R(e) {
      return { excludedUserDevice: e.excluded_user_device || [] };
    }
    var L = { WIFI: "Wifi", "3G": "3G" };
    function E(e) {
      return e ? [L.WIFI] : [];
    }
    function k(e) {
      var t = e.wireless_carrier,
        n = { wifiOnly: !1 };
      return (t && t.length && t[0] === L.WIFI && (n.wifiOnly = !0), n);
    }
    function I(e, t, n) {
      if (e !== !1) return [];
      for (var r = [], o = n; o <= t; o++) r.push(o);
      return r;
    }
    function T(e) {
      var t = e.college_years,
        n = { targetAllGraduationYears: !0 };
      return (
        t &&
          t.length &&
          ((n.minGradYear = t[0]),
          (n.maxGradYear = t[t.length - 1]),
          (n.targetAllGraduationYears = !1)),
        n
      );
    }
    function D(e) {
      var t = e || {};
      return (
        Array.isArray(t) && (t = {}),
        o("AdsTargetingLocationDataTransformer").convertKeyToString(t)
      );
    }
    function x(e, t) {
      var n, a, i, l, s, u, c, d, m, p, _, f, g, h, y, C;
      if (e == null) return {};
      var b = r("adsTargetingLocationGetLocationsCount")(e),
        v = null;
      if (b) {
        var S,
          R = t
            ? r("LocationConstants").DEFAULT_EXCLUSION_LOCATION_TYPES
            : r("LocationConstants").DEFAULT_LOCATION_TYPES;
        v = (S = e.location_types) != null ? S : R;
      }
      var L = babelHelpers.extends(
        {
          country_groups:
            (n =
              (a = e.country_groups) == null
                ? void 0
                : a.map(function (e) {
                    return typeof e == "string" ? e : e.key;
                  })) != null
              ? n
              : [],
          countries: e.countries || [],
          cities:
            (i =
              (l = e.cities) == null
                ? void 0
                : l.map(function (e) {
                    return {
                      distance_unit: e.distance_unit,
                      key: e.key,
                      name: e.name,
                      region: e.region,
                      region_id: e.region_id,
                      radius: e.radius,
                      country: e.country,
                    };
                  })) != null
              ? i
              : [],
          regions:
            (s =
              (u = e.regions) == null
                ? void 0
                : u.map(function (e) {
                    return { key: e.key, name: e.name, country: e.country };
                  })) != null
              ? s
              : [],
          location_cluster_ids:
            (c =
              (d = e.location_cluster_ids) == null
                ? void 0
                : d.map(function (e) {
                    return { key: e.key, country: e.country };
                  })) != null
              ? c
              : [],
          zips:
            (m =
              (p = e.zips) == null
                ? void 0
                : p.map(function (e) {
                    return {
                      key: e.key,
                      name: e.name,
                      country: e.country,
                      region_id: e.region_id,
                    };
                  })) != null
              ? m
              : [],
          geo_markets:
            (_ =
              (f = e.geo_markets) == null
                ? void 0
                : f.map(function (e) {
                    return { key: e.key, name: e.name, country: e.country };
                  })) != null
              ? _
              : [],
          electoral_districts:
            (g =
              (h = e.electoral_districts) == null
                ? void 0
                : h.map(function (e) {
                    return {
                      key: e.key,
                      name: e.name,
                      country: e.country,
                      deprecation_code: e.deprecation_code,
                    };
                  })) != null
              ? g
              : [],
          political_districts:
            (y =
              (C = e.political_districts) == null
                ? void 0
                : C.map(function (e) {
                    return { key: e.key, name: e.name, country: e.country };
                  })) != null
              ? y
              : [],
          large_geo_areas: e.large_geo_areas
            ? e.large_geo_areas.map(function (e) {
                return {
                  key: e.key,
                  name: e.name,
                  country: e.country,
                  region: e.region,
                  region_id: e.region_id,
                };
              })
            : [],
          medium_geo_areas: e.medium_geo_areas
            ? e.medium_geo_areas.map(function (e) {
                return {
                  key: e.key,
                  name: e.name,
                  country: e.country,
                  region: e.region,
                  region_id: e.region_id,
                };
              })
            : [],
          small_geo_areas: e.small_geo_areas
            ? e.small_geo_areas.map(function (e) {
                return {
                  key: e.key,
                  name: e.name,
                  country: e.country,
                  region: e.region,
                  region_id: e.region_id,
                };
              })
            : [],
          metro_areas: e.metro_areas
            ? e.metro_areas.map(function (e) {
                return {
                  key: e.key,
                  name: e.name,
                  country: e.country,
                  region: e.region,
                  region_id: e.region_id,
                };
              })
            : [],
          subcities: e.subcities
            ? e.subcities.map(function (e) {
                return {
                  key: e.key,
                  name: e.name,
                  country: e.country,
                  region: e.region,
                  region_id: e.region_id,
                };
              })
            : [],
          neighborhoods: e.neighborhoods
            ? e.neighborhoods.map(function (e) {
                return {
                  key: e.key,
                  name: e.name,
                  country: e.country,
                  region: e.region,
                  region_id: e.region_id,
                };
              })
            : [],
          subneighborhoods: e.subneighborhoods
            ? e.subneighborhoods.map(function (e) {
                return {
                  key: e.key,
                  name: e.name,
                  country: e.country,
                  region: e.region,
                  region_id: e.region_id,
                };
              })
            : [],
          custom_locations: e.custom_locations
            ? e.custom_locations.map(function (e) {
                if (
                  e.custom_type == r("LocationConstants").CUSTOM_TYPE_MULTI_CITY
                ) {
                  var t = {
                    custom_type: e.custom_type,
                    min_population: e.min_population,
                    max_population: e.max_population,
                  };
                  return e.country
                    ? babelHelpers.extends({}, t, { country: e.country })
                    : babelHelpers.extends({}, t, {
                        country_group: e.country_group,
                      });
                }
                var n = e.address_string;
                return (
                  (!n ||
                    o("AdsCommonTargetingLatLonUtils").isLatLonString(n)) &&
                    (n = void 0),
                  {
                    name: e.address_string,
                    address_string: n,
                    distance_unit: e.distance_unit,
                    latitude: e.latitude,
                    longitude: e.longitude,
                    primary_city_id: Number(e.primary_city_id),
                    radius: e.radius,
                    region_id: Number(e.region_id),
                    country: e.country,
                  }
                );
              })
            : [],
          places: e.places
            ? e.places.map(function (e) {
                return {
                  key: e.key,
                  distance_unit: e.distance_unit,
                  radius: e.radius,
                  country: e.country,
                  region_id: e.region_id,
                };
              })
            : [],
        },
        v != null ? { location_types: v } : null,
      );
      return L;
    }
    function $(e) {
      return x(e, !1);
    }
    function P(e) {
      return { geoLocations: D(e.geo_locations) };
    }
    function N(e) {
      return x(e, !0);
    }
    function M(e) {
      return { excludedGeoLocations: D(e.excluded_geo_locations) };
    }
    function w(e) {
      return e || [];
    }
    function A(e) {
      return {
        contextualTargetingCategories: e.contextual_targeting_categories || [],
      };
    }
    function F(e) {
      var t = e || [],
        n = [];
      return (
        t.forEach(function (e) {
          if (!(Object.keys(e).length <= 1)) {
            if (
              e.type ===
              r("AdsFlexibleTargetingConstants").ITEM_TYPE.INCLUDE_ALL
            )
              Object.keys(e).forEach(function (t) {
                if (t !== "type") {
                  var r,
                    o = (r = e[t]) != null ? r : [];
                  o.forEach(function (e) {
                    var r = {};
                    ((r[t] = [e]), n.push(r));
                  });
                }
              });
            else if (
              e.type ===
              r("AdsFlexibleTargetingConstants").ITEM_TYPE.INCLUDE_ANY
            ) {
              var t = {};
              (Object.keys(e).forEach(function (n) {
                n !== "type" &&
                  (n === "custom_audiences" && e[n] != null
                    ? (t[n] = f(e[n]))
                    : (t[n] = e[n]));
              }),
                n.push(t));
            }
          }
        }),
        n
      );
    }
    function O(e) {
      var t = e || [],
        n = {};
      return (
        t.forEach(function (e) {
          Object.keys(e).length <= 1 ||
            (e.type ===
              r("AdsFlexibleTargetingConstants").ITEM_TYPE.EXCLUDE_ANY &&
              Object.keys(e).forEach(function (t) {
                t !== "type" &&
                  ((n[t] = n[t] || []), (n[t] = n[t].concat(e[t])));
              }));
        }),
        n
      );
    }
    function B(e) {
      return W(e);
    }
    function W(e) {
      var t = [];
      return (
        Object.keys(e).forEach(function (n) {
          if (
            e[n] &&
            r("AdsFlexibleTargetingConstants").SUPPORT_TARGETING_TYPES[n]
          ) {
            var o = {
              type: r("AdsFlexibleTargetingConstants").ITEM_TYPE.INCLUDE_ANY,
            };
            ((o[n] = e[n]), t.push(o));
          }
        }),
        t.push.apply(t, U(e.flexible_spec, e.exclusions)),
        { flexibleSpec: oe(t) }
      );
    }
    function q(e, t) {
      var n, o, a;
      switch (t) {
        case r("LocationConstants").CITIES:
          return (
            (n = {}),
            (n[r("AddressPart").CITY] = e.name),
            (n[r("AddressPart").REGION] = e.region),
            (n[r("AddressPart").COUNTRY] = e.country_name),
            n
          );
        case r("LocationConstants").REGIONS:
          return (
            (o = {}),
            (o[r("AddressPart").REGION] = e.name),
            (o[r("AddressPart").COUNTRY] = e.country_name),
            o
          );
        case r("LocationConstants").ZIPS:
          return (
            (a = {}),
            (a[r("AddressPart").POSTAL_CODE] = e.name),
            (a[r("AddressPart").CITY] = e.primary_city),
            (a[r("AddressPart").REGION] = e.region),
            (a[r("AddressPart").COUNTRY] = e.country_name),
            a
          );
        default: {
          var i = new Error("Unsupported location type");
          throw (i.stack, i);
        }
      }
    }
    function U(e, t) {
      var n = [];
      return (
        e &&
          e.forEach(function (e) {
            Array.isArray(e)
              ? e.forEach(function (e) {
                  n.push(
                    babelHelpers.extends({}, e, {
                      type: r("AdsFlexibleTargetingConstants").ITEM_TYPE
                        .INCLUDE_ANY,
                    }),
                  );
                })
              : n.push(
                  babelHelpers.extends({}, e, {
                    type: r("AdsFlexibleTargetingConstants").ITEM_TYPE
                      .INCLUDE_ANY,
                  }),
                );
          }),
        t &&
          Object.keys(t).length &&
          n.push(
            babelHelpers.extends(
              {
                type: r("AdsFlexibleTargetingConstants").ITEM_TYPE.EXCLUDE_ANY,
              },
              t,
            ),
          ),
        n
      );
    }
    function V(e) {
      return g[e];
    }
    var H =
      ((e = {}),
      (e[(s = o("AdsAPISpec")).TargetingField.AgeMax] = { getter: p, from: _ }),
      (e[s.TargetingField.AgeMin] = { getter: h, from: _ }),
      (e[s.TargetingField.AgeRange] = { getter: p, from: _ }),
      (e[s.TargetingField.Genders] = { getter: p, from: _ }),
      (e[s.TargetingField.Interests] = { getter: p, from: _ }),
      (e[s.TargetingField.UserAdclusters] = { getter: p, from: _ }),
      (e[s.TargetingField.ConjunctiveUserAdclusters] = { getter: p, from: _ }),
      (e[s.TargetingField.CustomAudiences] = { getter: f, from: _ }),
      (e[s.TargetingField.ProspectingAudience] = { getter: p, from: _ }),
      (e[s.TargetingField.ExcludedCustomAudiences] = { getter: f, from: _ }),
      (e[s.TargetingField.DynamicAudienceIds] = { getter: p, from: _ }),
      (e[s.TargetingField.ExcludedDynamicAudienceIds] = { getter: p, from: _ }),
      (e[s.TargetingField.ExcludedProductAudienceSpecs] = {
        getter: p,
        from: _,
      }),
      (e[s.TargetingField.ProductAudienceSpecs] = { getter: p, from: _ }),
      (e[s.TargetingField.Connections] = { getter: p, from: _ }),
      (e[s.TargetingField.ExcludedConnections] = { getter: p, from: _ }),
      (e[s.TargetingField.ExcludedPublisherCategories] = {
        getter: p,
        from: _,
      }),
      (e[s.TargetingField.ExcludedPublisherListIDs] = { getter: p, from: _ }),
      (e[s.TargetingField.BrandSafetyContentFilterLevels] = {
        getter: p,
        from: _,
      }),
      (e[s.TargetingField.ExcludedBrandSafetyContentTypes] = {
        getter: p,
        from: _,
      }),
      (e[s.TargetingField.InstreamVideoSkippableExcluded] = {
        getter: p,
        from: _,
      }),
      (e[s.TargetingField.PublisherVisibilityCategories] = {
        getter: p,
        from: _,
      }),
      (e[s.TargetingField.FriendsOfConnections] = { getter: p, from: _ }),
      (e[s.TargetingField.FbDealID] = { getter: p, from: _ }),
      (e[s.TargetingField.EngagementSpecs] = { getter: p, from: _ }),
      (e[s.TargetingField.ExcludedEngagementSpecs] = { getter: p, from: _ }),
      (e[s.TargetingField.InterestedIn] = { getter: p, from: _ }),
      (e[s.TargetingField.RelationshipStatuses] = { getter: p, from: _ }),
      (e[s.TargetingField.FamilyStatuses] = { getter: p, from: _ }),
      (e[s.TargetingField.Industries] = { getter: p, from: _ }),
      (e[s.TargetingField.LifeEvents] = { getter: p, from: _ }),
      (e[s.TargetingField.Politics] = { getter: p, from: _ }),
      (e[s.TargetingField.Income] = { getter: p, from: _ }),
      (e[s.TargetingField.NetWorth] = { getter: p, from: _ }),
      (e[s.TargetingField.HomeType] = { getter: p, from: _ }),
      (e[s.TargetingField.HomeOwnership] = { getter: p, from: _ }),
      (e[s.TargetingField.HomeValue] = { getter: p, from: _ }),
      (e[s.TargetingField.EthnicAffinity] = { getter: p, from: _ }),
      (e[s.TargetingField.Generation] = { getter: p, from: _ }),
      (e[s.TargetingField.HouseholdComposition] = { getter: p, from: _ }),
      (e[s.TargetingField.Moms] = { getter: p, from: _ }),
      (e[s.TargetingField.OfficeType] = { getter: p, from: _ }),
      (e[s.TargetingField.Locales] = { getter: p, from: _ }),
      (e[s.TargetingField.Timezones] = { getter: p, from: _ }),
      (e[s.TargetingField.TargetingOptimization] = { getter: p, from: _ }),
      (e[s.TargetingField.TargetingRelaxationTypes] = { getter: p, from: _ }),
      (e[s.TargetingField.TargetingAutomation] = { getter: p, from: _ }),
      (e[s.TargetingField.TafeCaMitigationStrategy] = { getter: p, from: _ }),
      (e[s.TargetingField.EducationMajors] = { getter: p, from: _ }),
      (e[s.TargetingField.EducationSchools] = { getter: p, from: _ }),
      (e[s.TargetingField.WorkEmployers] = { getter: p, from: _ }),
      (e[s.TargetingField.WorkPositions] = { getter: p, from: _ }),
      (e[s.TargetingField.Behaviors] = { getter: p, from: _ }),
      (e[s.TargetingField.Gatekeepers] = { getter: p, from: _ }),
      (e[s.TargetingField.FollowProfiles] = { getter: p, from: _ }),
      (e[s.TargetingField.FollowProfilesNegative] = { getter: p, from: _ }),
      (e[s.TargetingField.ExcludedUserAdclusters] = { getter: p, from: _ }),
      (e[s.TargetingField.PageTypes] = { getter: p, from: _ }),
      (e[s.TargetingField.AppInstallState] = { getter: p, from: _ }),
      (e[s.TargetingField.InstallStateApplication] = { getter: p, from: _ }),
      (e[s.TargetingField.PlacePageSetIDs] = { getter: p, from: _ }),
      (e[s.TargetingField.AlternateAutoTargetingOption] = {
        getter: p,
        from: _,
      }),
      (e[s.TargetingField.DirectInstallDevices] = { getter: p, from: S }),
      (e[s.TargetingField.UserOs] = { getter: y, from: C }),
      (e[s.TargetingField.UserDevice] = { getter: b, from: v }),
      (e[s.TargetingField.ExcludedUserDevice] = { getter: p, from: R }),
      (e[s.TargetingField.WirelessCarrier] = { getter: E, from: k }),
      (e[s.TargetingField.CollegeYears] = { getter: I, from: T }),
      (e[s.TargetingField.EducationStatuses] = { getter: p, from: _ }),
      (e[s.TargetingField.GeoLocations] = { getter: $, from: P }),
      (e[s.TargetingField.ExcludedGeoLocations] = { getter: N, from: M }),
      (e[s.TargetingField.ContextualTargetingCategories] = {
        getter: w,
        from: A,
      }),
      (e[s.TargetingField.FlexibleSpec] = { getter: F, from: W }),
      (e[s.TargetingField.Exclusions] = { getter: O, from: B }),
      (e[s.TargetingField.CatalogBasedTargeting] = { getter: p, from: _ }),
      (e[s.TargetingField.MarketingMessageTargeting] = { getter: p, from: _ }),
      (e[s.TargetingField.MarketingMessageChannels] = { getter: p, from: _ }),
      (e[s.TargetingField.SubscriberUniverse] = { getter: p, from: _ }),
      (e[s.TargetingField.UserAgeUnknown] = { getter: p, from: _ }),
      e);
    function G(e, t, n) {
      o("adsObserveRuntimeType").adsObserveRuntimeType(
        "any_type:targeting_from_api_input",
        "PoorlyTypedAPISpec",
        e,
      );
      var a = {};
      return (
        o("AdsAPISpec").TARGETING_FIELDS.forEach(function (t) {
          var r,
            i = t,
            l = (r = u.get(i)) != null ? r : o("AdsUtils").underscoreKey(i);
          if ((u.set(i, l), !(n && !e[l]))) {
            var s = g[i],
              c = H[t].from;
            if (c === _)
              t === o("AdsAPISpec").TargetingField.UserAgeUnknown
                ? (a[i] = e[l] != null ? e[l] : s)
                : (a[i] = e[l] || s);
            else {
              var d = c(e, i, s);
              for (var m in d) a[m] = d[m];
            }
          }
        }),
        t && t[r("AdsFlexibleTargetingConstants").FLEXIBLE_TARGETING_API]
          ? Object.keys(
              r("AdsFlexibleTargetingConstants").SUPPORT_TARGETING_TYPES,
            ).forEach(function (e) {
              return delete a[o("AdsUtils").camelCaseKey(e)];
            })
          : delete a.flexibleSpec,
        o("adsObserveRuntimeType").adsObserveRuntimeType(
          "any_type:targeting_from_api_output",
          "PoorlyTypedAPISpec",
          a,
        ),
        a
      );
    }
    function z(e) {
      var t = {};
      return (
        o("AdsAPISpec").TARGETING_FIELDS.forEach(function (n) {
          var r = n,
            a = e[r],
            i = o("AdsUtils").underscoreKey(r);
          (a === void 0 && (a = g[r]),
            n === o("AdsAPISpec").TargetingField.UserOs
              ? (t[i] = H[n].getter(
                  e.mobileOperatingSystem,
                  e.minIosVersion,
                  e.maxIosVersion,
                  e.minAndroidVersion,
                  e.maxAndroidVersion,
                  e.minWindowsVersion,
                  e.maxWindowsVersion,
                ))
              : n === o("AdsAPISpec").TargetingField.UserDevice
                ? (t[i] = H[n].getter(
                    e.mobileOperatingSystem,
                    e.mobileDevices || g.mobileDevices,
                  ))
                : n === o("AdsAPISpec").TargetingField.ExcludedUserDevice
                  ? (t[i] = H[o("AdsAPISpec").TargetingField.UserDevice].getter(
                      e.mobileOperatingSystem,
                      e.excludedMobileDevices || g.mobileDevices,
                    ))
                  : n === o("AdsAPISpec").TargetingField.WirelessCarrier
                    ? (t[i] = H[n].getter(e.wifiOnly || g.wifiOnly))
                    : n === o("AdsAPISpec").TargetingField.CollegeYears ||
                      (n === o("AdsAPISpec").TargetingField.Exclusions
                        ? (t[i] = H[n].getter(e.flexibleSpec))
                        : n === o("AdsAPISpec").TargetingField.Gatekeepers
                          ? (t[i] = H[n].getter(e.gatekeepers))
                          : n === o("AdsAPISpec").TargetingField.FollowProfiles
                            ? (t[i] = H[n].getter(e.followProfiles))
                            : n ===
                                o("AdsAPISpec").TargetingField
                                  .FollowProfilesNegative
                              ? (t[i] = H[n].getter(e.followProfilesNegative))
                              : (t[i] = H[n].getter(a, e, r))));
        }),
        e.sex &&
          (t.genders = e.sex === o("AdsAPISpec").GENDERS.ALL ? [] : [e.sex]),
        r("trimObject")(t)
      );
    }
    var j = H[s.TargetingField.CollegeYears].from,
      K = H[s.TargetingField.ContextualTargetingCategories].from,
      Q = H[s.TargetingField.FollowProfiles].from,
      X = H[s.TargetingField.FollowProfilesNegative].from,
      Y = H[s.TargetingField.Gatekeepers].from,
      J = H[s.TargetingField.UserOs].from,
      Z = H[s.TargetingField.CollegeYears].getter,
      ee = H[s.TargetingField.ContextualTargetingCategories].getter,
      te = H[s.TargetingField.FollowProfiles].getter,
      ne = H[s.TargetingField.FollowProfilesNegative].getter,
      re = H[s.TargetingField.Gatekeepers].getter;
    function oe(e) {
      return (
        e.length ||
          e.push({
            type: r("AdsFlexibleTargetingConstants").ITEM_TYPE.INCLUDE_ANY,
          }),
        e
      );
    }
    ((l.fromApi = G),
      (l.targetingSpecToApi = z),
      (l.fromFollowProfiles = Q),
      (l.fromFollowProfilesNegative = X),
      (l.fromGatekeepers = Y),
      (l.getFollowProfiles = te),
      (l.getFollowProfilesNegative = ne),
      (l.getGatekeepers = re),
      (l.fromCollegeYears = j),
      (l.fromContextualTargetingCategories = K),
      (l.fromExclusions = B),
      (l.fromFlexibleSpec = W),
      (l.fromGeoLocations = P),
      (l.fromExcludedGeoLocations = M),
      (l.fromUserOs = J),
      (l.getCollegeYears = Z),
      (l.getContextualTargetingCategories = ee),
      (l.getExclusions = O),
      (l.getFlexibleSpec = F),
      (l.getGeoLocations = $),
      (l.getUserOs = y),
      (l.getGeoLocationApiSpec = x),
      (l.getIntlAddressMetadata = q),
      (l.getDefaultValue = V),
      (l._keyAccessors = H));
  },
  98,
);
