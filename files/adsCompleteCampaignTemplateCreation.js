__d(
  "adsCompleteCampaignTemplateCreation",
  [
    "AdDraftFragmentSource",
    "AdsCreateCompletedAction",
    "AdsQuickCreateModalUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      (o("AdsQuickCreateModalUtils").closeQuickCreationModal(),
        r("AdsCreateCompletedAction").dispatch(
          {
            adgroupFragmentIDs: e.adgroupFragmentIDs,
            adgroupIDs: e.adgroupIDs,
            campaignFragmentIDs: e.campaignFragmentIDs,
            campaignGroupFragmentIDs: e.campaignGroupFragmentIDs,
            campaignGroupIDs: e.campaignGroupIDs,
            campaignIDs: e.campaignIDs,
            createdInCF: !1,
            creationSource: r("AdDraftFragmentSource")
              .CAMPAIGN_TEMPLATE_CREATION,
          },
          {
            line: "22",
            module: "adsCompleteCampaignTemplateCreation.js",
            moduleID: i.id,
          },
        ));
    }
    l.default = e;
  },
  98,
);
