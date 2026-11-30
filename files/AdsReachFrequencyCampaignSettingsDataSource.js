__d(
  "AdsReachFrequencyCampaignSettingsDataSource",
  [
    "AdsCFCampaignEditorContext",
    "AdsEditingCampaignEditorContext",
    "AdsReachFrequencyFlowStore",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, o) {
      var a,
        i = n("AdsReachFrequencyFlowStore"),
        l = i.isCreateFlow()
          ? r("AdsCFCampaignEditorContext")
          : r("AdsEditingCampaignEditorContext"),
        s = l.campaignPlainObjectSelector(e);
      return {
        campaignGroupID:
          (a = o != null ? o : s == null ? void 0 : s.campaign_id) != null
            ? a
            : l.selectedCampaignGroupIDsSelector()[0],
        predictionID: s != null ? s.rf_prediction_id : t,
      };
    }
    l.getCurrentCampaignSettings = e;
  },
  98,
);
