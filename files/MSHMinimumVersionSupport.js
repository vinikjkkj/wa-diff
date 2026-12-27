__d(
  "MSHMinimumVersionSupport",
  ["SV_MSH_MINIMUM_VERSION_SUPPORT"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 3;
    function s(t) {
      var n = t.split(".");
      if (
        n.length !== e ||
        n.some(function (e) {
          return e === "";
        })
      )
        return null;
      var r = n.map(function (e) {
          return Number(e);
        }),
        o = r[0],
        a = r[1],
        i = r[2];
      return !Number.isInteger(o) ||
        !Number.isInteger(a) ||
        !Number.isInteger(i)
        ? null
        : { major: o, minor: a, patch: i };
    }
    function u(e, t) {
      return e.major !== t.major
        ? e.major > t.major
        : e.minor !== t.minor
          ? e.minor > t.minor
          : e.patch >= t.patch;
    }
    function c(e, t) {
      var n = r("SV_MSH_MINIMUM_VERSION_SUPPORT").minimumVersions[e];
      if (t == null || n == null) return !1;
      var o = s(t),
        a = s(n);
      return o != null && a != null && u(o, a);
    }
    ((l.parseMSHExtensionVersion = s),
      (l.isExtensionVersionAtLeast = u),
      (l.getIsExtensionVersionAtFeatureMinimum = c));
  },
  98,
);
