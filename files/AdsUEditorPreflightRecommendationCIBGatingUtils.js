__d(
  "AdsUEditorPreflightRecommendationCIBGatingUtils",
  ["AdsExperimentsFunnelLogger", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "ads_pfr_cib_revamp_26";
    function s(e) {
      if ((e === void 0 && (e = !0), e === !0)) {
        var t = r("qex")._("5697") === !0,
          n = r("gkx")("28753");
        return t || n;
      }
      var o = r("qex")._("5698") === !0,
        a = r("gkx")("28755");
      return o || a;
    }
    function u(t, n, r) {
      switch (t) {
        case e:
          return s(n);
        default:
          return !1;
      }
    }
    function c(e, t, n) {
      switch (e) {
        case "abtesting_2026h1_ibt_babt_positive_guidance": {
          r("AdsExperimentsFunnelLogger")
            .withoutAccountID()
            .setEventName("BABT_PFR_CONTENT_RENDER_ENTRY")
            .addActionParam("recommendation_type", t)
            .addActionParam("ad_object_id", n != null ? n : "")
            .logOnce();
          var o = r("qex")._("2998") === !0;
          return o && t === "advantage_plus_audience";
        }
        default:
          return !1;
      }
    }
    function d(t) {
      return t === e;
    }
    function m(t) {
      return t === e;
    }
    ((l.isInCIBRevampTestGroup = s),
      (l.shouldUseCIBContent = u),
      (l.shouldUseBABTContent = c),
      (l.isCIBContentAvailable = d),
      (l.isContentUsingCIBVariant = m));
  },
  98,
);
