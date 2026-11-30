__d(
  "adsUEditorScheduleDFOCBOBudgetResetForCampaigns",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsCampaignRecordAccessors",
    "AdsDFOBudgetGuidanceUtils",
    "AdsEditingCampaignGroupEditorContext",
    "AdsUEditorHostIDs",
    "AdsUEditorMessagingDestinationUtils",
    "adsUEditorScheduleDFOCBOBudgetResetAfterManualOptimizationGoalChange",
    "gkx",
    "ifRequired",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.campaignGroupsByCampaignID,
        n = e.campaignIDs,
        a = e.campaignsByID,
        i = e.destinationType,
        l = e.hostID,
        s = e.pageID,
        u = [],
        c = new Set();
      if (
        (n.forEach(function (e) {
          var n,
            l = (n = a.get(e)) == null ? void 0 : n.getValue(),
            d = t.get(e);
          if (
            !(
              l == null ||
              d == null ||
              o("AdsAPICampaignGroupRecordUtils").getBudgetType(d) == null ||
              (s != null &&
                r("AdsCampaignRecordAccessors").promoted_object.page_id.get(
                  l,
                ) === s)
            )
          ) {
            var m =
              i != null
                ? i
                : r("AdsCampaignRecordAccessors").destination_type.get(l);
            o(
              "AdsUEditorMessagingDestinationUtils",
            ).isClickToMessageAdDestination(m) &&
              o("AdsDFOBudgetGuidanceUtils").isEligibleCampaignForDFOSABRZO(
                m,
                r("AdsCampaignRecordAccessors").optimization_goal.get(l),
              ) &&
              (u.push(e), c.add(d.id));
          }
        }),
        !(c.size === 0 || !r("gkx")("24308")))
      ) {
        var d = {
          campaignGroupIDs: Array.from(c),
          changedCampaignIDs: u,
          hostID: l,
        };
        l === r("AdsUEditorHostIDs").EDITING
          ? r(
              "adsUEditorScheduleDFOCBOBudgetResetAfterManualOptimizationGoalChange",
            )(
              babelHelpers.extends({}, d, {
                campaignContext: r("AdsEditingCampaignGroupEditorContext"),
              }),
            )
          : l === r("AdsUEditorHostIDs").CREATION &&
            r("ifRequired")("AdsCFCampaignGroupEditorContext", function (e) {
              r(
                "adsUEditorScheduleDFOCBOBudgetResetAfterManualOptimizationGoalChange",
              )(babelHelpers.extends({}, d, { campaignContext: e }));
            });
      }
    }
    l.default = e;
  },
  98,
);
