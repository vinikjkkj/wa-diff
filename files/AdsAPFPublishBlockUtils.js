__d(
  "AdsAPFPublishBlockUtils",
  ["AdAsyncRequestStatus", "AdsBusinessIntegrityAuthenticationUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.some(c);
    }
    function s(e) {
      return e.filter(c).map(function (e) {
        return e.fragment_id;
      });
    }
    function u(e) {
      var t = !1;
      for (var n of e)
        if (n.status !== r("AdAsyncRequestStatus").SUCCESS) {
          if (!c(n)) return !1;
          t = !0;
        }
      return t;
    }
    function c(e) {
      if (e.status === r("AdAsyncRequestStatus").SUCCESS) return !1;
      var t = e.error_code;
      return (
        t != null &&
        t !== "" &&
        Number(t) ===
          o("AdsBusinessIntegrityAuthenticationUtils")
            .AD_PUBLISH_FRICTION_CHALLENGE_ERROR_CODE.APF
      );
    }
    ((l.isAPFBlockedFromFragmentStatuses = e),
      (l.getAPFBlockedFragmentIDs = s),
      (l.hasOnlyAPFPublishErrors = u));
  },
  98,
);
