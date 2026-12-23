__d(
  "AdsUserOSUtils",
  ["AppAdsConfig.experimental", "isFalsey"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (r("isFalsey")(e))
        return { os: null, min_version: null, max_version: null };
      var t = e.split("_ver_")[0],
        n = e.replace("_and_above", "").split("_ver_")[1],
        o = n ? n.split("_to_")[0] : null,
        a = n ? n.split("_to_")[1] : null;
      return {
        os: t,
        min_version: o != null && o !== "" ? o : null,
        max_version: a != null && a !== "" ? a : null,
      };
    }
    function s(e, t, n) {
      return r("isFalsey")(t)
        ? e
        : r("isFalsey")(n)
          ? e + "_ver_" + t + "_and_above"
          : e + "_ver_" + t + "_to_" + n;
    }
    function u(e) {
      var t,
        n = r("AppAdsConfig.experimental").mobileOsVersionNames,
        o = Object.keys((t = n[e]) != null ? t : {}),
        a = s(e, o[0]);
      return a;
    }
    ((l.splitUserOS = e),
      (l.toUserOSString = s),
      (l.getOSLowestMinVersion = u));
  },
  98,
);
