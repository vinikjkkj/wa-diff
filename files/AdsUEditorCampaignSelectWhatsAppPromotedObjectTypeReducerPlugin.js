__d(
  "AdsUEditorCampaignSelectWhatsAppPromotedObjectTypeReducerPlugin",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsODAXStoreUtils",
    "AdsPageStore",
    "AdsProfileVisitSABRBudgetRestoreUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectWhatsAppPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignWhatsAppMutators",
    "AdsWhatsAppFeatureGating",
    "CTXDaypartingOnAMUtils",
    "adsUEditorAccountSelector",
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
          },
          function (e, t, n) {
            var a = n.account,
              i = n.campaignGroupMap,
              l = n.eligibilityInformation,
              s = n.getPage,
              u = n.objectives,
              c = babelHelpers.extends({}, l, {
                promotedObjectType: r("AdsPromotedObjectTypes").WHATSAPP,
                objectStoreURL: null,
                containsOffer: !1,
              }),
              d = o("AdsMutators").mutateEach(
                e,
                t.campaignIDs,
                function (e, n) {
                  var l = r("nullthrows")(u.get(n));
                  return o("AdsMutators").chain(
                    function (e) {
                      return o("AdsMutators").chain(
                        r("AdsCampaignRecordAccessors").targeting.user_os
                          .delete,
                        r("AdsCampaignRecordAccessors").targeting.user_device
                          .delete,
                        r("AdsCampaignRecordAccessors").targeting
                          .app_install_state.delete,
                      )(e);
                    },
                    function (e) {
                      return o(
                        "AdsUEditorCampaignWhatsAppMutators",
                      ).setWhatsAppPromotedObjectTypeForMessages(
                        e,
                        a,
                        l,
                        c,
                        null,
                        s,
                        !0,
                        r("AdCampaignDestination").WHATSAPP,
                        t.pageWhatsAppNumberID,
                      );
                    },
                    function (e) {
                      if (t.pageID != null)
                        return r(
                          "AdsCampaignRecordAccessors",
                        ).promoted_object.page_id.set(t.pageID, e);
                      if (l === r("AdsAPIObjectives").OUTCOME_LEADS) {
                        var n = r(
                          "AdsCampaignRecordAccessors",
                        ).promoted_object.page_id.get(e);
                        return o(
                          "AdsODAXStoreUtils",
                        ).maybeRetainOrDefaultPageID(
                          r("AdsPromotedObjectTypes").WHATSAPP,
                          e,
                          n,
                        );
                      }
                      return e;
                    },
                    function (e) {
                      var n = r(
                        "AdsCampaignRecordAccessors",
                      ).destination_type.get(e);
                      if (
                        n !== r("AdCampaignDestination").WHATSAPP ||
                        l !== r("AdsAPIObjectives").LINK_CLICKS
                      )
                        return e;
                      if (t.pageID != null) {
                        var i = s(t.pageID);
                        if (
                          (i == null
                            ? void 0
                            : i.has_whatsapp_business_number) === !0 &&
                          o(
                            "AdsWhatsAppFeatureGating",
                          ).isConversationEnabledForTrafficObjectiveWhatsappForNonEU(
                            a,
                            l,
                            !0,
                          )
                        )
                          return r(
                            "AdsCampaignRecordAccessors",
                          ).optimization_goal.set(
                            r("AdsAPIOptimizationGoals").CONVERSATIONS,
                            e,
                          );
                      }
                      return e;
                    },
                    function (e) {
                      return r(
                        "AdsCampaignRecordAccessors",
                      ).frequency_control_specs.delete(e);
                    },
                    function (e) {
                      return o(
                        "CTXDaypartingOnAMUtils",
                      ).clearCTXDaypartingForIneligibleGoal(
                        e,
                        l,
                        i.get(n),
                        t.hostID,
                      );
                    },
                  )(e);
                },
              );
            return o(
              "AdsProfileVisitSABRBudgetRestoreUtils",
            ).restoreSABRDefaultedBudgets(d, t.campaignIDs);
          },
          o("AdsUEditorCampaignSelectWhatsAppPromotedObjectTypeDataActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
