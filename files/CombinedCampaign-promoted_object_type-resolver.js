__d(
  "CombinedCampaign-promoted_object_type-resolver",
  [
    "AdsAPICampaignRecordUtils",
    "CombinedCampaignPromotedObjectTypeResolver.graphql",
    "RelayHooks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var r = o("RelayHooks").readFragment(
        e !== void 0
          ? e
          : (e = n("CombinedCampaignPromotedObjectTypeResolver.graphql")),
        t,
      );
      return o("AdsAPICampaignRecordUtils").getDerivedPromotedObjectType(
        r,
        r == null ? void 0 : r.combined_campaign_group,
        r == null ? void 0 : r.client_ads_promoted_object_type_ui,
      );
    }
    l.promoted_object_type = s;
  },
  98,
);
