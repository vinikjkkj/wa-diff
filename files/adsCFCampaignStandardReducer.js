__d(
  "adsCFCampaignStandardReducer",
  [
    "AdsBuyingTypes",
    "AdsCFCampaignStateUtils",
    "AdsCampaignRecordAccessors",
    "AdsCreationRfInitNewDataActionFlux",
    "AdsCreationRfSetPredictionIdDataActionFlux",
    "AdsMutators",
    "AdsPlacementActions",
    "AdsPlacementConstants",
    "AdsReachFrequencyDestinationUtils",
    "AdsReachFrequencyFlowImportPredictionActionFlux",
    "AdsReachFrequencyFlowInitExistingActionFlux",
    "AdsReachFrequencyFlowInitNewActionFlux",
    "AdsUEditorHostIDs",
    "AdsUEditorUtils",
    "FBLogger",
    "adsCFGetActiveCampaignIDState_HACK",
    "adsCFGetBuyingType_HACK",
    "adsCFGetReachFrequencyState_HACK",
    "enumObjectKeys",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      if (
        !o("AdsUEditorUtils").shouldHostHandleAction(
          t,
          r("AdsUEditorHostIDs").CREATION,
        )
      )
        return e;
      var a = e;
      switch (
        (o("AdsPlacementActions").PLACEMENT_CAMPAIGN_ACTIONS.has(t.type) &&
          r("adsCFGetBuyingType_HACK")() === r("AdsBuyingTypes").RESERVED &&
          (a = c(a, t.ids)),
        t.type)
      ) {
        case o("AdsCreationRfInitNewDataActionFlux").actionType:
        case o("AdsReachFrequencyFlowInitExistingActionFlux").actionType:
        case o("AdsReachFrequencyFlowInitNewActionFlux").actionType:
          return r("adsCFGetBuyingType_HACK")() !== r("AdsBuyingTypes").RESERVED
            ? a
            : c(a, [t.campaignID]);
        case o("AdsReachFrequencyFlowImportPredictionActionFlux").actionType: {
          var i = d(a, [t.campaignID], t.prediction.id);
          return (
            o("AdsReachFrequencyDestinationUtils").isDestinationApp(
              t.prediction.objective_name,
            ) && (i = s(i, [t.campaignID], t.prediction.object_store_url)),
            u(i, [t.campaignID], t.prediction.name)
          );
        }
        case o("AdsCreationRfSetPredictionIdDataActionFlux").actionType:
          return d(
            a,
            o("AdsCFCampaignStateUtils").getActiveCampaignIDs(
              r("adsCFGetActiveCampaignIDState_HACK")(),
            ),
            t.predictionID,
          );
      }
      return a;
    }
    function s(e, t, n) {
      return o("AdsMutators").mutateEach(e, t, function (e) {
        return r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.object_store_url.set(n, e);
      });
    }
    function u(e, t, n) {
      return o("AdsMutators").mutateEach(e, t, function (e) {
        return r("AdsCampaignRecordAccessors").name.set(n, e);
      });
    }
    function c(e, t) {
      var n = r("adsCFGetReachFrequencyState_HACK")(),
        a = n.placement;
      return (
        a == null &&
          r("FBLogger")("ads").mustfix(
            "should not happen (or if happens, need to fix) since we init state with default",
          ),
        o("AdsMutators").mutateEach(e, t, function (e) {
          var t = e;
          return (
            a &&
              (o("AdsPlacementConstants").PLACEMENT_FIELD_TO_AD_SET_PATHS.map(
                function (e) {
                  t = t.deleteIn(e);
                },
              ),
              r("enumObjectKeys")(a).map(function (e) {
                var n = o(
                  "AdsPlacementConstants",
                ).PLACEMENT_FIELD_TO_AD_SET_PATHS.get(e);
                if (!n) {
                  r("FBLogger")("ads").mustfix("Unknown placement field %s", e);
                  return;
                }
                t = t.setIn(n, r("immutable").fromJS(a[e]));
              })),
            t
          );
        })
      );
    }
    function d(e, t, n) {
      return o("AdsMutators").mutateEach(e, t, function (e) {
        return r("AdsCampaignRecordAccessors").rf_prediction_id.set(n, e);
      });
    }
    l.default = e;
  },
  98,
);
