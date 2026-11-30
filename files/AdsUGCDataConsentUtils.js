__d(
  "AdsUGCDataConsentUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t,
        n,
        r =
          e == null ||
          (t = e.creative) == null ||
          (t = t.creative_sourcing_spec) == null
            ? void 0
            : t.ugc_spec,
        o = r == null ? void 0 : r.enroll_status;
      return o == null
        ? null
        : {
            enrollActionType:
              r == null || (n = r.action_metadata) == null ? void 0 : n.type,
            enrollStatus: o,
          };
    }
    function l(t) {
      var n;
      return ((n = e(t)) == null ? void 0 : n.enrollStatus) === "OPT_IN";
    }
    function s(t) {
      var n = e(t);
      return (
        n != null &&
        n.enrollStatus === "OPT_OUT" &&
        n.enrollActionType === "MANUAL"
      );
    }
    ((i.getUGCDataConsent = e),
      (i.isUGCDataConsentEffectivelyOn = l),
      (i.isUGCDataConsentExplicitOptOut = s));
  },
  66,
);
