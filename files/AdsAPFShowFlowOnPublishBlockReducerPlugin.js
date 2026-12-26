__d(
  "AdsAPFShowFlowOnPublishBlockReducerPlugin",
  [
    "AdAsyncRequestStatus",
    "AdsAPFPublishBlockUtils",
    "AdsAPFUserExperienceQEUtils",
    "AdsBusinessIntegrityAuthenticationUtils",
    "AdsCompromiseChallengeFlowType",
    "adsDraftGetFragmentStatusesFromPublishResponse",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        (typeof e == "number" || typeof e == "string") &&
        Number(e) ===
          o("AdsBusinessIntegrityAuthenticationUtils")
            .AD_PUBLISH_FRICTION_CHALLENGE_ERROR_CODE.APF
      );
    }
    function s(t, n) {
      var r;
      return n ||
        e((r = t.response.publish_error) == null ? void 0 : r.error_code)
        ? !0
        : t.isInitialRequestFailure &&
            (e(t.publishRequestError.code) ||
              e(t.publishRequestError.error_subcode));
    }
    function u(e, t) {
      var n = o("AdsAPFPublishBlockUtils").getAPFBlockedFragmentIDs(t);
      return n.length > 0
        ? n
        : e.isInitialRequestFailure
          ? e.fragmentIDs
          : t
              .filter(function (e) {
                return e.status !== r("AdAsyncRequestStatus").SUCCESS;
              })
              .map(function (e) {
                return e.fragment_id;
              });
    }
    function c(t) {
      return t.every(function (t) {
        var n = t.status,
          o = t.error_code;
        return (
          n === r("AdAsyncRequestStatus").SUCCESS ||
          o == null ||
          o === "" ||
          e(o)
        );
      });
    }
    var d = {
        reduce: function (t, n) {
          var e = t.didAutoResumePublish,
            a = t.didAutoResumePublish
              ? babelHelpers.extends({}, t, { didAutoResumePublish: !1 })
              : t;
          if (t.activeChallengeFlow != null) return a;
          var i = r("adsDraftGetFragmentStatusesFromPublishResponse")(
              n.response,
            ),
            l = o("AdsAPFPublishBlockUtils").isAPFBlockedFromFragmentStatuses(
              i,
            );
          if (
            !s(n, l) ||
            !o("AdsAPFUserExperienceQEUtils").isInAPFUserExperienceTestGroup()
          )
            return a;
          var d = u(n, i),
            m =
              d.length > 0 &&
              (l
                ? o("AdsAPFPublishBlockUtils").hasOnlyAPFPublishErrors(i)
                : c(i));
          return babelHelpers.extends({}, a, {
            activeChallengeFlow: r("AdsCompromiseChallengeFlowType").APF,
            blockedPublish:
              e || !m ? null : { draftID: n.draftID, fragmentIDs: d },
          });
        },
      },
      m = d;
    l.default = m;
  },
  98,
);
