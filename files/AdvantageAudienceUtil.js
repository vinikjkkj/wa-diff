__d(
  "AdvantageAudienceUtil",
  ["fbt", "AdsAPIObjectives", "AdsLeadGenAutomationQEUtils", "justknobx"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e() {
      return r("justknobx")._("3978");
    }
    var u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ "");
    function h(e) {
      var t,
        n = [
          (t = r("AdsAPIObjectives")).OUTCOME_TRAFFIC,
          t.OUTCOME_ENGAGEMENT,
          t.LINK_CLICKS,
          t.CANVAS_APP_ENGAGEMENT,
          t.EVENT_RESPONSES,
          t.MESSAGES,
          t.MOBILE_APP_ENGAGEMENT,
          t.OFFER_CLAIMS,
          t.PAGE_LIKES,
          t.POST_ENGAGEMENT,
        ];
      return n.includes(e);
    }
    function y(e) {
      var t,
        n = [
          (t = r("AdsAPIObjectives")).OUTCOME_AWARENESS,
          t.BRAND_AWARENESS,
          t.LOCAL_AWARENESS,
          t.REACH,
          t.RESEARCH_POLL,
          t.STORE_VISITS,
          t.VIDEO_VIEWS,
        ];
      return n.includes(e);
    }
    function C(e) {
      var t = [
        r("AdsAPIObjectives").OUTCOME_SALES,
        r("AdsAPIObjectives").WEBSITE_CONVERSIONS,
        r("AdsAPIObjectives").PRODUCT_CATALOG_SALES,
      ];
      return t.includes(e);
    }
    function b(e) {
      var t = [
        r("AdsAPIObjectives").APP_INSTALLS,
        r("AdsAPIObjectives").CANVAS_APP_INSTALLS,
        r("AdsAPIObjectives").MOBILE_APP_INSTALLS,
      ];
      return t.includes(e);
    }
    function v(t, n, r, a, i) {
      if (e()) {
        if (o("AdsLeadGenAutomationQEUtils").isLeadsObjective(t) || h(t))
          return r;
        if (b(t) || C(t)) return n;
        if (y(t)) return a;
      }
      return i;
    }
    function S(t, n, r, a, i, l, s) {
      if (e()) {
        if (o("AdsLeadGenAutomationQEUtils").isLeadsObjective(t)) return a;
        if (h(t)) return i;
        if (b(t)) return r;
        if (C(t)) return n;
        if (y(t)) return l;
      }
      return s;
    }
    function R(e, t) {
      return t ? S(e, u, u, m, _, f, g) : S(e, c, d, p, _, f, g);
    }
    ((l.getAdvantageAudienceUpdatedStatNumber = v),
      (l.getAdvantageAudienceUpdatedStatDescription = S),
      (l.getAudienceMetricDetails = R));
  },
  226,
);
