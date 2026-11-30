__d(
  "AdsUEditorOfflineDataFieldReducerPlugin",
  [
    "AdsDeliveryOmnichannelUtils",
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorSetOfflineDatasetFieldsDataActionFlux",
    "adsCampaignOfflineCustomConversion",
    "adsUEditorCampaignDatasetSplitSelector",
    "adsUEditorCampaignUniformSelectedPixelIDSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            datasetSplitInfoLO: o("adsUEditorCampaignDatasetSplitSelector")
              .adsUEditorCampaignDatasetWithSplitsSelector,
            selectedPixelID: o(
              "adsUEditorCampaignUniformSelectedPixelIDSelector",
            ).uniformSelectedPixelIDSelector,
          },
          function (e, t, n) {
            var r = n.datasetSplitInfoLO,
              a = n.selectedPixelID,
              i = r.hasValue() ? r.getValue() : null;
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              o("AdsMutators").chain(
                function (e) {
                  var n,
                    r =
                      (n = e.promoted_object) == null ||
                      (n = n.omnichannel_object) == null ||
                      (n = n.offline) == null ||
                      (n = n.get(0)) == null
                        ? void 0
                        : n.get("offline_conversion_data_set_id");
                  return t.offlineDatasetID != null &&
                    t.offlineDatasetID !== "" &&
                    r !== t.offlineDatasetID
                    ? o(
                        "adsCampaignOfflineCustomConversion",
                      ).deleteOfflineCustomConversionID(e)
                    : e;
                },
                function (e) {
                  return o(
                    "AdsDeliveryOmnichannelUtils",
                  ).setOfflineObjectForOmnichannelObject(e, t.offlineDatasetID);
                },
                function (e) {
                  return o(
                    "AdsDeliveryOmnichannelUtils",
                  ).setDatasetSplitIdsForOmnichannelObjects(
                    e,
                    t.offlineDatasetID,
                    i,
                    a,
                  );
                },
              ),
            );
          },
          o("AdsUEditorSetOfflineDatasetFieldsDataActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
