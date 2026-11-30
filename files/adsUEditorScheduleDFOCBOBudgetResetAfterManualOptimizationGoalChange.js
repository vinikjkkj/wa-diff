__d(
  "adsUEditorScheduleDFOCBOBudgetResetAfterManualOptimizationGoalChange",
  [
    "AdsDataAtom",
    "AdsUEditorCampaignGroupResetBudgetAfterOptimizationGoalChangeAction",
    "adsUEditorCampaignsByCampaignGroupIDSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var n = t.campaignContext,
        o = t.campaignGroupIDs,
        a = t.changedCampaignIDs,
        l = t.hostID;
      (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
        var e = r("adsUEditorCampaignsByCampaignGroupIDSelector")(n);
        e.hasValue() &&
          r(
            "AdsUEditorCampaignGroupResetBudgetAfterOptimizationGoalChangeAction",
          ).dispatch(
            {
              campaignGroupIDs: o,
              campaignIDs: a,
              campaignsByCampaignGroupID: e.getValueEnforcing(),
              hostID: l,
            },
            {
              line: "40",
              module:
                "adsUEditorScheduleDFOCBOBudgetResetAfterManualOptimizationGoalChange.js",
              moduleID: i.id,
            },
          );
      });
    }
    l.default = s;
  },
  98,
);
