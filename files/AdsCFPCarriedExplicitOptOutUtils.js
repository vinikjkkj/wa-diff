__d(
  "AdsCFPCarriedExplicitOptOutUtils",
  ["AdsAPIAdgroupRecordUtils", "AdsCFPCarriedExplicitOptOutStoreUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["creative", "degrees_of_freedom_spec", "creative_features_spec"];
    function s(e, t) {
      var n;
      return (
        o("AdsAPIAdgroupRecordUtils").isDuplicatedAdgroup(e) &&
        ((n = t.get(e.id)) == null ? void 0 : n.isNew) === !0
      );
    }
    function u(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : {};
    }
    function c(e) {
      return u(e).enroll_status;
    }
    function d(e) {
      return e === "MANUAL" || e === "STICKY";
    }
    function m(e, t) {
      return (
        t &&
        c(e) === "OPT_OUT" &&
        d(u(u(e).action_metadata).type) &&
        o(
          "AdsCFPCarriedExplicitOptOutStoreUtils",
        ).isKeepCarriedExplicitOptOutEnabledForSelectedAccount()
      );
    }
    function p(t, n) {
      return n == null ? void 0 : t.getIn([].concat(e, [n]));
    }
    ((l.isDuplicatedDraftAdgroup = o(
      "AdsCFPCarriedExplicitOptOutStoreUtils",
    ).isDuplicatedDraftAdgroup),
      (l.isUnpublishedDuplicatedAdgroup = s),
      (l.getEnrollStatus = c),
      (l.isCarriedExplicitOptOut = m),
      (l.getCarriedFeatureSpec = p));
  },
  98,
);
