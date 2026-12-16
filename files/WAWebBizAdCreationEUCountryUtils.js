__d(
  "WAWebBizAdCreationEUCountryUtils",
  ["WAWebBizAdCreationConsts"],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
        "AT",
        "BE",
        "BG",
        "HR",
        "CY",
        "CZ",
        "DK",
        "EE",
        "FI",
        "FR",
        "DE",
        "GR",
        "HU",
        "IE",
        "IT",
        "LV",
        "LT",
        "LU",
        "MT",
        "NL",
        "PL",
        "PT",
        "RO",
        "SK",
        "SI",
        "ES",
        "SE",
        "GB",
        "IS",
        "LI",
        "NO",
        "GG",
        "JE",
        "IM",
        "MC",
        "AD",
        "SM",
        "VA",
        "CH",
        "MQ",
        "YT",
        "GP",
        "GF",
        "RE",
        "MF",
      ]),
      s = new Set(["europe"]);
    function u(t) {
      return (
        (t == null
          ? void 0
          : t.some(function (t) {
              return t.country != null && e.has(t.country);
            })) === !0
      );
    }
    function c(t) {
      var n,
        r,
        o = t == null ? void 0 : t.geo_locations;
      return o == null
        ? !1
        : !!(
            ((n = o.countries) != null &&
              n.some(function (t) {
                return e.has(t);
              })) ||
            [
              o.cities,
              o.regions,
              o.custom_locations,
              o.zips,
              o.places,
              o.geo_markets,
            ].some(u) ||
            ((r = o.country_groups) != null &&
              r.some(function (e) {
                return s.has(e);
              }))
          );
    }
    function d(e) {
      return c(e)
        ? "LINK_CLICKS"
        : o("WAWebBizAdCreationConsts").WA_WEB_AD_OBJECTIVE;
    }
    ((l.hasEUCountriesInTargetSpec = c), (l.getAdObjective = d));
  },
  98,
);
