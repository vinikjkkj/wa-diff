__d(
  "AdsUEditorCampaignSetWhatsAppPromotedObjectTypeForMessagesReducerPlugin",
  [
    "AdsBulkValueUtils",
    "AdsMutators",
    "AdsPageStore",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignSetWhatsAppPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignWhatsAppMutators",
    "AdsUEditorSelectors",
    "AdsUEditorUnifiedCreationUtils",
    "CTXDaypartingOnAMUtils",
    "adsUEditorAccountSelector",
    "adsUEditorLocalPagesCTWASelector",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            campaignGroupMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
            objectives: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getObjective,
            ),
            eligibilityInformation: o("AdsUEditorCampaignSelectors")
              .eligibilityInformationSelector,
            getPage: r("AdsPageStore").getSelector,
            bulkIsODAXCampaignGroup: o(
              "AdsUEditorSelectors",
            ).campaignGroup.bulkByAccessorToJS(function (e) {
              return e.is_odax_campaign_group;
            }),
            isLocalPagesCTWA: o("adsUEditorLocalPagesCTWASelector")
              .isLocalPagesCTWASelector,
          },
          function (e, t, n) {
            var a = n.account,
              i = n.bulkIsODAXCampaignGroup,
              l = n.campaignGroupMap,
              s = n.eligibilityInformation,
              u = n.getPage,
              c = n.isLocalPagesCTWA,
              d = n.objectives,
              m = babelHelpers.extends({}, s, {
                promotedObjectType: r("AdsPromotedObjectTypes").WHATSAPP,
              }),
              p = o("AdsBulkValueUtils").getUniformValueOrDefault(i, !1);
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              function (e, n) {
                var i = r("nullthrows")(d.get(n)),
                  s = o(
                    "AdsUEditorUnifiedCreationUtils",
                  ).adsUEditorCampaignMessagesUnifiedCreationWithoutLog(i, p),
                  _ = !c,
                  f = o(
                    "AdsUEditorCampaignWhatsAppMutators",
                  ).setWhatsAppPromotedObjectTypeForMessages(
                    e,
                    a,
                    i,
                    m,
                    s,
                    u,
                    _,
                    t.newDestinationType,
                    t.pageWhatsAppNumberID,
                  );
                return o(
                  "CTXDaypartingOnAMUtils",
                ).clearCTXDaypartingForIneligibleGoal(f, i, l.get(n), t.hostID);
              },
            );
          },
          o("AdsUEditorCampaignSetWhatsAppPromotedObjectTypeDataActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
