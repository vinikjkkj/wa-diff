__d(
  "CallAdsMLDefaultingUtils",
  [
    "AdsDefaultPageDataProvider",
    "AdsInterfacesLogger",
    "AdsPageStore",
    "AdsPromotedObjectTypes",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0.75,
      s = 0.85,
      u = 0.75,
      c = 0.85,
      d = 0.9,
      m = 0.75,
      p = 0.85,
      _ = 0.9,
      f = {
        conversion_location: r("AdsPromotedObjectTypes").PHONE_CALL,
        source: "call_ads_ml_defaulting",
      };
    function g(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("5482") === !0 : r("qex")._("5483") === !0
      );
    }
    function h() {
      var t;
      return (t = r("qex")._("5484")) != null ? t : e;
    }
    function y(e) {
      var t = k(e);
      return t == null ? void 0 : t.call_ads_traffic_default_ml_score;
    }
    function C(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("5485") === !0 : r("qex")._("5486") === !0
      );
    }
    function b() {
      var e;
      return (e = r("qex")._("5487")) != null ? e : u;
    }
    function v(e) {
      var t = k(e);
      return t == null ? void 0 : t.call_ads_sales_default_ml_score;
    }
    function S(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("5491") === !0 : r("qex")._("5492") === !0
      );
    }
    function R() {
      var e;
      return (e = r("qex")._("5493")) != null ? e : m;
    }
    function L(e) {
      var t = k(e);
      return t == null ? void 0 : t.call_ads_engagement_default_ml_score;
    }
    function E(e, t) {
      var n;
      r("AdsInterfacesLogger").logOnce({
        eventName: "call_ads_l2_defaulting_decision",
        data:
          ((n = {}),
          (n.objective = e),
          (n.message = JSON.stringify({
            control_default: t.controlDefault,
            final_default: t.finalDefault,
            ml_score: t.mlScore,
            test_default: t.testDefault,
          })),
          n),
      });
    }
    function k(e) {
      var t,
        n,
        o =
          (t = r("AdsDefaultPageDataProvider")().get(e).getValue()) == null
            ? void 0
            : t.pageID,
        a =
          o != null
            ? (n = r("AdsPageStore").getLoadObject(o)) == null
              ? void 0
              : n.getValue()
            : null;
      return a;
    }
    ((l.TRAFFIC_THRESHOLD_A = e),
      (l.TRAFFIC_THRESHOLD_B = s),
      (l.SALES_THRESHOLD_A = u),
      (l.SALES_THRESHOLD_B = c),
      (l.SALES_THRESHOLD_C = d),
      (l.ENGAGEMENT_THRESHOLD_A = m),
      (l.ENGAGEMENT_THRESHOLD_B = p),
      (l.ENGAGEMENT_THRESHOLD_C = _),
      (l.CALL_ADS_ML_DEFAULT_DATA = f),
      (l.isCallAdsMLDefaultingEnabledTraffic = g),
      (l.getCallAdsMLGroupThresholdTraffic = h),
      (l.getCallAdsTrafficDefaultMLScore = y),
      (l.isCallAdsMLDefaultingEnabledSales = C),
      (l.getCallAdsMLGroupThresholdSales = b),
      (l.getCallAdsSalesDefaultMLScore = v),
      (l.isCallAdsMLDefaultingEnabledEngagement = S),
      (l.getCallAdsMLGroupThresholdEngagement = R),
      (l.getCallAdsEngagementDefaultMLScore = L),
      (l.logCallAdsMLDefaultingDecision = E));
  },
  98,
);
