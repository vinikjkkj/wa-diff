__d(
  "AdsRecommendationRelatedMediaMFRExperimentUtils",
  ["AdsInterfacesLogger", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set();
    function s(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("5354") === !0 : r("qex")._("5355") === !0
      );
    }
    function u(e) {
      return (
        e.recommendation_type === "adopt_related_media_suggestions" &&
        e.recommendation_stage === "MFR"
      );
    }
    function c(e) {
      var t = e.adAccountID,
        n = e.callSite,
        r = e.recommendations,
        o = e.visibleRecommendationCount,
        a = r.filter(u).length;
      if (a !== 0) {
        var i = s(!0);
        d({
          adAccountID: t,
          callSite: n,
          didLogExposure: !0,
          isInTestGroup: i,
          recommendationCount: a,
          visibleRecommendationCount: o,
        });
      }
    }
    function d(t) {
      var n,
        o = t.adAccountID,
        a = t.callSite,
        i = t.didLogExposure,
        l = t.isInTestGroup,
        s = t.recommendationCount,
        u = t.recommendationSource,
        c = t.visibleRecommendationCount,
        d = [
          a,
          o != null ? o : "",
          u != null ? u : "",
          String(l),
          String(i),
        ].join("|");
      if (!e.has(d)) {
        e.add(d);
        var m = JSON.stringify(
          Object.freeze({
            call_site: a,
            arm: l ? "test" : "control",
            exposure_mode: i ? "exposure_logged" : "silent_read",
            recommendation_count: s,
            recommendation_source: u,
            visible_recommendation_count: c,
          }),
        );
        r("AdsInterfacesLogger").log({
          eventName: "creative_flex_debug",
          data:
            ((n = {}),
            (n.ad_account_id = o),
            (n.event_source = "related_media_mfr_qe_exposure"),
            (n.subsequent_data = m),
            n),
        });
      }
    }
    ((l.isRelatedMediaMFREnabled = s),
      (l.logRelatedMediaMFRExposureIfCandidate = c),
      (l.logRelatedMediaMFRExposureDebug = d));
  },
  98,
);
