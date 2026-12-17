__d(
  "AdsYouthAdsAgeLimitEligibility",
  [
    "AdsYouthAdsIndonesia18MinAgeUtils",
    "AdsYouthAdsLegalAge",
    "adsTargetingGetCountriesFromSpec",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "TH",
      s = "ID";
    function u(e, t) {
      return e == null || e < c(t);
    }
    function c(e) {
      return r("isFalsey")(e)
        ? r("AdsYouthAdsLegalAge").GLOBAL
        : d(r("adsTargetingGetCountriesFromSpec")(e));
    }
    function d(t) {
      return t.includes(s) &&
        !o(
          "AdsYouthAdsIndonesia18MinAgeUtils",
        ).shouldEnable18MinAgeInIndonesia()
        ? r("AdsYouthAdsLegalAge").INDONESIA
        : t.includes(e)
          ? r("AdsYouthAdsLegalAge").THAILAND
          : r("AdsYouthAdsLegalAge").GLOBAL;
    }
    function m(e) {
      return r("isFalsey")(e)
        ? r("AdsYouthAdsLegalAge").GLOBAL
        : p(r("adsTargetingGetCountriesFromSpec")(e));
    }
    function p(t) {
      return t.length === 0
        ? r("AdsYouthAdsLegalAge").GLOBAL
        : Math.min.apply(
            Math,
            t.map(function (t) {
              return t === s &&
                !o(
                  "AdsYouthAdsIndonesia18MinAgeUtils",
                ).shouldEnable18MinAgeInIndonesia()
                ? r("AdsYouthAdsLegalAge").INDONESIA
                : t === e
                  ? r("AdsYouthAdsLegalAge").THAILAND
                  : r("AdsYouthAdsLegalAge").GLOBAL;
            }),
          );
    }
    function _(t) {
      var n = t ? r("adsTargetingGetCountriesFromSpec")(t) : [];
      return n.includes(s) &&
        !o(
          "AdsYouthAdsIndonesia18MinAgeUtils",
        ).shouldEnable18MinAgeInIndonesia()
        ? "Indonesia"
        : n.includes(e)
          ? "Thailand"
          : "Global";
    }
    ((l.THAILAND_COUNTRY_CODE = e),
      (l.INDONESIA_COUNTRY_CODE = s),
      (l.isYoungerThanAgeLimit = u),
      (l.getYouthAgeCutoff = c),
      (l.getYouthAgeCutoffForCountries = d),
      (l.getLowestAgeCutoff = m),
      (l.getLowestAgeCutoffForCountries = p),
      (l.getLegalYouthAgeVersionFromGeoLocations = _));
  },
  98,
);
