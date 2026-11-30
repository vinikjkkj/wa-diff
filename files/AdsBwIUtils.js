__d(
  "AdsBwIUtils",
  [
    "AdsBwICampaignGroupUtils",
    "AdsBwIConfig",
    "AdsCampaignGroupRecordAccessors",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = r("AdsCampaignGroupRecordAccessors").objective.get(e),
        a = o("AdsBwIConfig").getConfigValues(t);
      return a == null ? !1 : a.objectives.includes(n);
    }
    function s(e) {
      switch (e) {
        case "AMAZON":
          return "AMAZON";
        case "SHEIN":
          return "SHEIN";
        case "SHOPEE_MY":
          return "SHOPEE_MY";
        case "SHOPEE_SG":
          return "SHOPEE_SG";
        case "SHOPEE_TH":
          return "SHOPEE_TH";
        case "SHOPEE_TW":
          return "SHOPEE_TW";
        case "SHOPEE_VN":
          return "SHOPEE_VN";
        case "WALMART":
          return "WALMART";
        case "MELI":
          return "MELI";
        case "LOWES":
          return "LOWES";
        default:
          return "NONE";
      }
    }
    function u() {
      var e = r("gkx")("1577");
      return e;
    }
    ((l.isBwICampaignGroup = o("AdsBwICampaignGroupUtils").isBwICampaignGroup),
      (l.isEligibleBwICampaignGroup = e),
      (l.getBuyWithIntegrationPartnerTypeFromString = s),
      (l.getIsBWIGeneralizationEnabled = u));
  },
  98,
);
