__d(
  "adsCFDefaultCampaignPricingFieldsReducer",
  [
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsBuyingTypes",
    "AdsCFCampaignUtils",
    "AdsCFOptimizationStoreUtils",
    "AdsCampaignOptimizationPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsCreationPrefillOptimizationGoalDataActionFlux",
    "AdsDataAtom",
    "AdsMutators",
    "AdsOptimizationMutationUtils",
    "AdsPixelViewUpdateConversionChoiceActionFlux",
    "AdsPlacementActions",
    "AdsPromotedObjectTypes",
    "AdsSelectorUtils",
    "AdsUEditorCampaignSetMessengerPromotedObjectTypeDataActionFlux",
    "adsCFActiveCampaignIDSelector",
    "adsCFGetAccountAPIState_HACK",
    "adsCFGetBuyingType_HACK",
    "adsCFSelectedObjectiveSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = [r("adsCFActiveCampaignIDSelector")];
    function c(e) {
      return (
        o("AdsPlacementActions").PLACEMENT_CAMPAIGN_ACTIONS.has(e) ||
        o("AdsCFCampaignUtils").shouldRegenerateCampaign(e) ||
        o("AdsCFCampaignUtils").shouldRegenerateCampaignPricing(e) ||
        o("AdsCFCampaignUtils").isChangeCreationModeAction(e) ||
        e === o("AdsCreationPrefillOptimizationGoalDataActionFlux").actionType
      );
    }
    function d(e) {
      return o("AdsMutators").mutateEach(
        e,
        r("adsCFActiveCampaignIDSelector")().ids,
        function (e) {
          return e.withMutations(function (e) {
            var t;
            return o("AdsMutators").chain(
              (t = r("AdsCampaignRecordAccessors")).is_autobid.delete,
              t.bid_info.delete,
              t.bid_type.delete,
              t.optimization_goal.delete,
              t.billing_event.delete,
            )(e);
          });
        },
      );
    }
    var m = function (n, a, i) {
        if (
          ((s || (s = r("AdsDataAtom"))).waitFor(
            (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens(u),
          ),
          !c(a.type))
        )
          return n;
        var t = r("adsCFGetBuyingType_HACK")(),
          l = r("adsCFGetAccountAPIState_HACK")();
        return t === r("AdsBuyingTypes").RESERVED
          ? d(n)
          : o("AdsMutators").mutateEach(
              n,
              r("adsCFActiveCampaignIDSelector")().ids,
              function (t) {
                if (
                  !o("AdsCFCampaignUtils").isNew(t) ||
                  (o("AdsPlacementActions").PLACEMENT_CAMPAIGN_ACTIONS.has(
                    a.type,
                  ) &&
                    a.eligibilityInformation) ||
                  (o("AdsCFCampaignUtils").isChangeCreationModeAction(a.type) &&
                    i &&
                    i.has(t.id))
                )
                  return t;
                (s || (s = r("AdsDataAtom"))).waitFor(
                  (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                    r("adsCFSelectedObjectiveSelector"),
                  ]),
                );
                var n = r("adsCFSelectedObjectiveSelector")();
                if (
                  a.type ===
                    o("AdsPixelViewUpdateConversionChoiceActionFlux")
                      .actionType &&
                  n === r("AdsAPIObjectives").NONE
                )
                  return t;
                var u = o("AdsAPICampaignRecordUtils").getPromotedObjectType(
                  n,
                  t,
                );
                a.type ===
                  o(
                    "AdsUEditorCampaignSetMessengerPromotedObjectTypeDataActionFlux",
                  ).actionType && (u = r("AdsPromotedObjectTypes").MESSENGER);
                var c = r("AdsCampaignOptimizationPluginResolver").resolve({
                    objective: n,
                    promotedObjectType: u,
                    destinationType: o(
                      "AdsAPICampaignRecordUtils",
                    ).getDestinationType(t),
                  }),
                  d = o("AdsCFOptimizationStoreUtils").getOptimizationGoalParam(
                    a,
                    t,
                  );
                return o(
                  "AdsOptimizationMutationUtils",
                ).resetOptimizationRelatedFields(l, t, c, n, d);
              },
            );
      },
      p = m;
    l.default = p;
  },
  98,
);
