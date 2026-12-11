__d(
  "AdsCTVUtils",
  ["AdsAPIDevicePlatform", "filterNulls", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e != null &&
        e.length === 1 &&
        e[0] === r("AdsAPIDevicePlatform").CONNECTED_TV
      );
    }
    function s(t) {
      return (
        t.length > 0 &&
        t.every(function (t) {
          return e(r("filterNulls")(t != null ? t : []));
        })
      );
    }
    function u(t) {
      return t.some(function (t) {
        return e(r("filterNulls")(t != null ? t : []));
      });
    }
    function c(e) {
      switch (e) {
        case "OUTCOME_SALES":
          return "OUTCOME_SALES";
        case "OUTCOME_AWARENESS":
          return "OUTCOME_AWARENESS";
        default:
          return null;
      }
    }
    function d() {
      return r("gkx")("23904") && r("gkx")("28691");
    }
    ((l.isCTVDevicePlatformSelected = e),
      (l.areAllCampaignsCTVOnlyFromDevicePlatforms = s),
      (l.hasAnyCampaignCTVOnlyFromDevicePlatforms = u),
      (l.getObjective = c),
      (l.isCTVBetaEnabled = d));
  },
  98,
);
