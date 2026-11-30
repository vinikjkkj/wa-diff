__d(
  "adsTargetingGetDefaultTargetingSpec",
  [
    "AdsTargetingRelaxationFactory",
    "AdsValidationConsts",
    "AdsYouthAdsAgeLimitEligibility",
    "AdsYouthAdsIndonesia18MinAgeUtils",
    "adsCommonTargetingGetDefaultCountryByBusinessCountryCode",
    "adsCommonTargetingLogAlternativeCountryComparison",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")(
      "adsCommonTargetingGetDefaultGeoLocationByPastPublish",
    ).__setRef("adsTargetingGetDefaultTargetingSpec");
    function s(t, n, a, i, l) {
      var s,
        c = String(t.id);
      c.startsWith("act_") && (c = c.substring(4));
      var d = r("adsCommonTargetingGetDefaultCountryByBusinessCountryCode")(n);
      l != null
        ? r("adsCommonTargetingLogAlternativeCountryComparison")(c, l, d, n)
        : e.onReady(function (e) {
            e(c, d, n);
          });
      var m =
          Object.keys(i).length === 0 ||
          (i == null || (s = i.interest_expansion) == null
            ? void 0
            : s.is_enabled),
        p = o("AdsTargetingRelaxationFactory").AdsTargetingRelaxationFactory({
          objective: a,
        }),
        _ = m ? p.getTargetingOptimizationFieldValue() : "none";
      return {
        age_min: u(d),
        age_max: r("AdsValidationConsts").maxAge,
        geo_locations: {
          countries: [d],
          location_types: ["home", "recent", "frequently_in"],
        },
        targeting_optimization: _,
      };
    }
    function u(e) {
      var t;
      return e === o("AdsYouthAdsAgeLimitEligibility").INDONESIA_COUNTRY_CODE &&
        o("AdsYouthAdsIndonesia18MinAgeUtils").shouldEnable18MinAgeInIndonesia()
        ? r("AdsValidationConsts").minAgeDefault
        : (t = r("AdsValidationConsts").nonDefaultMinAgeByCountryCode[e]) !=
            null
          ? t
          : r("AdsValidationConsts").minAgeDefault;
    }
    function c(e) {
      var t,
        n = r("AdsValidationConsts").minAgeDefault,
        o = e == null || (t = e.geo_locations) == null ? void 0 : t.countries;
      return (
        o != null &&
          !o.isEmpty() &&
          (n = o.reduce(function (e, t) {
            var n = u(t);
            return Math.max(e, n);
          }, n)),
        n
      );
    }
    ((l.adsTargetingGetDefaultTargetingSpec = s),
      (l.getCountryMinAge = u),
      (l.getMinLegallyViableAgeForTargetingCountries = c));
  },
  98,
);
