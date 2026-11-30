__d(
  "AdsPFRCIBALLogging",
  ["AdsMgmtCprBenchmarkLogging"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        CARD_TITLE: "pfr_cib_card_title",
        HOVER_CARD: "pfr_cib_hover_card",
      },
      s = "pfr_cib",
      u = {
        HUB_ADDITIONAL: "pfr_hub_additional",
        HUB_TOP: "pfr_hub_top",
        INLINE_CARD: "inline_card",
      };
    function c(e, t) {
      var n = e.adObjectIDs,
        r = e.adObjectLevel,
        a = e.cibType,
        i = e.placement,
        l = e.recommendationID;
      return {
        ad_object_ids: n.join(","),
        ad_object_level: r,
        cib_type: a,
        engagement: t ? "true" : "false",
        pi_feature: s,
        placement: i,
        product_area: o("AdsMgmtCprBenchmarkLogging")
          .PERFORMANCE_INTELLIGENCE_PRODUCT_AREA,
        recommendation_id: l != null ? l : "",
      };
    }
    function d(e) {
      return {
        metadata: c(e, !1),
        uiEventMetadata: { click: c(e, !0), mouseover: c(e, !0) },
      };
    }
    ((l.PFR_CIB_SURFACES = e),
      (l.PFR_CIB_PLACEMENTS = u),
      (l.getPFRCIBLoggingProps = d));
  },
  98,
);
