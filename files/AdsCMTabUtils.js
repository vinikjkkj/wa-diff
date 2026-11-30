__d(
  "AdsCMTabUtils",
  ["invariant", "AdsCMTabConfig", "AdsObjectTypes", "isTruthy"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      if (t && t.length > 1)
        switch (e) {
          case "campaign_group":
            return "campaign_groups";
          case "campaign":
            return "campaigns";
          case "ad_group":
            return "ad_groups";
        }
      return r("AdsCMTabConfig").samDefaults[e];
    }
    function u(e) {
      switch (e) {
        case "campaign_groups":
          return r("AdsObjectTypes").CAMPAIGN_GROUP;
        case "campaigns":
          return r("AdsObjectTypes").CAMPAIGN;
        case "ad_groups":
          return r("AdsObjectTypes").ADGROUP;
        default:
          return r("AdsObjectTypes").CAMPAIGN_GROUP;
      }
    }
    function c(e) {
      switch (e) {
        case r("AdsObjectTypes").ACCOUNT:
          return "accounts";
        case r("AdsObjectTypes").CAMPAIGN_GROUP:
          return "campaign_groups";
        case r("AdsObjectTypes").CAMPAIGN:
          return "campaigns";
        case r("AdsObjectTypes").ADGROUP:
          return "ad_groups";
        case r("AdsObjectTypes").TRANSACTION:
          return "transactions";
        case r("AdsObjectTypes").CREATIVE:
          return "creatives";
        default:
          return null;
      }
    }
    function d(e) {
      var t = c(e);
      return (r("isTruthy")(t) || s(0, 386, e), t);
    }
    ((l.getDefaultTabForPage = e),
      (l.getObjectTypeFromTabValue = u),
      (l.getManagementTabForObjectType = d));
  },
  98,
);
