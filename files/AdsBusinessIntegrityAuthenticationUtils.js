__d(
  "AdsBusinessIntegrityAuthenticationUtils",
  ["isTruthy"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      TWO_FACTOR: 2446859,
      TWO_FACTOR_SYNC: 3858008,
      SMS: 2446945,
      SMS_SYNC: 3858009,
      IDV: 2446980,
      IDV_SYNC: 3858010,
      PEER_APPROVAL: 2446984,
      NAV: 3858013,
      APF: 3858385,
    };
    function s(t) {
      var n = [e.TWO_FACTOR, e.IDV, e.IDV_SYNC, e.SMS, e.PEER_APPROVAL, e.APF];
      return n.includes(t.key);
    }
    function u(e) {
      if (e == null) return !1;
      var t = ["not_verified", "pending"];
      return (
        t.includes(e.status) && (e.CTAList || []).filter(Boolean).length > 0
      );
    }
    function c(e) {
      if (e == null) return !1;
      var t = ["pending_submission", "not_verified"];
      return t.includes(e.status);
    }
    function d(t, n) {
      var r = n.getValue();
      return r == null
        ? t
        : t.mapEntries(function (t) {
            var n = t[0],
              o = t[1],
              a = o.filter(function (t) {
                var o = t.key;
                switch (o) {
                  case e.TWO_FACTOR:
                  case e.TWO_FACTOR_SYNC:
                    return !r.isReauthedForAdPublish;
                  case e.NAV:
                    return c(r.newAdvertiserVerificationState);
                  case e.SMS:
                  case e.SMS_SYNC:
                  case e.IDV:
                  case e.IDV_SYNC:
                    return u(r.verificationState);
                  case e.PEER_APPROVAL:
                    return !f(
                      n,
                      r == null ? void 0 : r.peerApprovalPermissions,
                    );
                  case e.APF:
                    return !r.isAPFCleared;
                  default:
                    return !0;
                }
              });
            return [n, a];
          });
    }
    function m(e) {
      var t, n;
      return (
        ((t = e.getValue()) == null ? void 0 : t.isAPFEnrolled) === !0 &&
        ((n = e.getValue()) == null ? void 0 : n.isAPFCleared) !== !0
      );
    }
    function p(t) {
      return t.some(function (t) {
        var n = t.key;
        return n === e.APF;
      });
    }
    function _() {
      return !0;
    }
    function f(e, t) {
      return r("isTruthy")(
        (t == null ? void 0 : t.isAuthorizedApprover) &&
          !(t != null && t.approverOwnedUnapprovedAdgroupIDs.includes(e)),
      );
    }
    ((l.AD_PUBLISH_FRICTION_CHALLENGE_ERROR_CODE = e),
      (l.isAPFAsyncError = s),
      (l.isUserActionNeededForXFACChallenge = u),
      (l.excludeAdPublishFrictionErrorsIfUserPassedChallenge = d),
      (l.shouldInjectAPFError = m),
      (l.hasAPFError = p),
      (l.isAPFAsyncReviewerErrorCardLaunched = _),
      (l.isApproverAuthorizedToReviewAdgroup = f));
  },
  98,
);
