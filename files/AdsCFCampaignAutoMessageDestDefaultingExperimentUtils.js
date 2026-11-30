__d(
  "AdsCFCampaignAutoMessageDestDefaultingExperimentUtils",
  ["AdsInterfacesLogger", "ClickToMessageCTXMDFeatureGating", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e ? r("gkx")("8519") : r("gkx")("8914");
    }
    function s(t) {
      var n, a, i, l;
      if (
        (r("AdsInterfacesLogger").log({
          eventName: "ads_auto_manual_message_dest_defaulting_migration",
          data:
            ((l = {}),
            (l.objective = t.objective),
            (l.promoted_object_type_variation = t.promotedObjectType),
            (l.campaign_id = (n = t.campaignId) != null ? n : ""),
            (l.page_id = (a = t.pageId) != null ? a : ""),
            (l.campaign_destination_type =
              (i = t.destinationType) != null ? i : ""),
            l),
        }),
        !(t.pageId === null || t.destinationType === null))
      ) {
        var s = e(!1);
        s &&
          o(
            "ClickToMessageCTXMDFeatureGating",
          ).isAutomaticDestinationFeatureEnabled(!1, !0, !1, t.objective, !1);
      }
    }
    ((l.getIsInAutoMessageDestinationStateDefaultingMigrationGK = e),
      (l.logAutoMessageDestinationStateDefaultingMigration = s));
  },
  98,
);
