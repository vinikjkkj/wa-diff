__d(
  "AdsCTVUtils",
  ["AdsAPIDevicePlatform", "AdsCampaignRecordAccessors", "filterNulls", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      switch (e) {
        case "mobile":
          return "MOBILE";
        case "desktop":
          return "DESKTOP";
        case "connected_tv":
          return "CONNECTED_TV";
        default:
          return null;
      }
    }
    function s(t) {
      if (t == null) return null;
      var n = Array.from(new Set(r("filterNulls")(t.map(e))));
      return n.length > 0 ? n : null;
    }
    function u(e) {
      return (
        e != null &&
        e.length === 1 &&
        e[0] === r("AdsAPIDevicePlatform").CONNECTED_TV
      );
    }
    function c(e) {
      return e == null || e.length === 0
        ? !1
        : e.every(function (e) {
            var t;
            return u(
              (t = r(
                "AdsCampaignRecordAccessors",
              ).targeting.device_platforms.get(e)) == null
                ? void 0
                : t.toArray(),
            );
          });
    }
    function d(e) {
      return (
        e.length > 0 &&
        e.every(function (e) {
          return u(r("filterNulls")(e != null ? e : []));
        })
      );
    }
    function m(e) {
      return e.some(function (e) {
        return u(r("filterNulls")(e != null ? e : []));
      });
    }
    function p(e) {
      switch (e) {
        case "OUTCOME_SALES":
          return "OUTCOME_SALES";
        case "OUTCOME_AWARENESS":
          return "OUTCOME_AWARENESS";
        default:
          return null;
      }
    }
    function _() {
      return r("gkx")("23904") && r("gkx")("28691");
    }
    ((l.getDevicePlatformsFromArray = s),
      (l.isCTVDevicePlatformSelected = u),
      (l.areAllCampaignsCTVOnly = c),
      (l.areAllCampaignsCTVOnlyFromDevicePlatforms = d),
      (l.hasAnyCampaignCTVOnlyFromDevicePlatforms = m),
      (l.getObjective = p),
      (l.isCTVBetaEnabled = _));
  },
  98,
);
