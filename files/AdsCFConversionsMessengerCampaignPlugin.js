__d(
  "AdsCFConversionsMessengerCampaignPlugin",
  [
    "AdCampaignDestinationAutomaticManual",
    "AdsAPIObjectives",
    "AdsCFCampaignAutoMessageDestDefaultingExperimentUtils",
    "AdsCFConversionsCampaignPlugin",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignRecordAccessors",
    "AdsPromotedObjectTypes",
    "AdsUEditorMessagingDestinationUtils",
    "ClickToMessageCTXMDFeatureGating",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = babelHelpers.extends(
        {},
        r("AdsCFDefaultCampaignPlugin"),
        r("AdsCFConversionsCampaignPlugin"),
        {
          type: "campaign",
          key: "conversions/messenger",
          pivots: {
            objective: r("AdsAPIObjectives").CONVERSIONS,
            promotedObjectType: r("AdsPromotedObjectTypes").MESSENGER,
          },
          mergeDependenciesToCampaign: function (t, n) {
            var e,
              a = r(
                "AdsCFConversionsCampaignPlugin",
              ).mergeDependenciesToCampaign(t, n),
              i = (e = a.promoted_object) == null ? void 0 : e.page_id,
              l = a.destination_type;
            if (i == null || l == null) return a;
            var s = o(
              "ClickToMessageCTXMDFeatureGating",
            ).isAutomaticDestinationFeatureEnabled(
              !1,
              !0,
              !1,
              r("AdsAPIObjectives").CONVERSIONS,
              !0,
            );
            if (!s) return a;
            var u = o(
              "AdsUEditorMessagingDestinationUtils",
            ).isSingleDestination(l)
              ? r("AdCampaignDestinationAutomaticManual").MANUAL
              : r("AdCampaignDestinationAutomaticManual").AUTOMATIC;
            return o(
              "AdsCFCampaignAutoMessageDestDefaultingExperimentUtils",
            ).getIsInAutoMessageDestinationStateDefaultingMigrationGK(!0)
              ? r("AdsCampaignRecordAccessors").automatic_manual_state.set(u, a)
              : a;
          },
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
