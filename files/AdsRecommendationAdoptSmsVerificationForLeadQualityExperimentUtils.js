__d(
  "AdsRecommendationAdoptSmsVerificationForLeadQualityExperimentUtils",
  ["AdsInterfacesLogger", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "adoption_sms_verification_for_lead_quality",
      s = "can_see_mfr";
    function u(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("4873") === !0 : r("qex")._("4890") === !0
      );
    }
    function c(t) {
      var n,
        o = t.adAccountID,
        a = t.callSite,
        i = t.didLogExposure,
        l = t.isInVisibleGroup,
        u = t.recommendationCount,
        c = t.recommendationHashString,
        d = t.recommendationSource,
        m = t.wwwRequestID;
      r("AdsInterfacesLogger").log({
        eventName: "adopt_sms_verification_for_lead_quality_qe_exposure_debug",
        data:
          ((n = {}),
          (n.ad_account_id = o),
          (n.event_source = a),
          (n.experiment_variant = l ? "test" : "control"),
          (n.qe_experiment_name = s),
          (n.qe_universe_name = e),
          (n.recommendation_count = u),
          (n.recommendation_hash_string = c),
          (n.recommendation_source = d),
          (n.sub_event = i ? "exposure_logged" : "silent_read"),
          (n.www_request_id = m),
          n),
      });
    }
    ((l.getIsInAdoptSmsVerificationForLeadQualityMFRVisibleGroup = u),
      (l.logAdoptSmsVerificationForLeadQualityExposureDebug = c));
  },
  98,
);
