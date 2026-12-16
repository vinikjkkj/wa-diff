__d(
  "AdsCFXReceiptDialogChangeCampaignSectionModeReducerPlugin",
  ["AdsCFConstants"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return t.merge({
            adgroupSectionMode:
              n.campaignSectionMode !==
              o("AdsCFConstants").QuickCreateSectionMode.SKIP_CAMPAIGN
                ? o("AdsCFConstants").QuickCreateSectionMode.CREATE_NEW_ADGROUP
                : o("AdsCFConstants").QuickCreateSectionMode.SKIP_ADGROUP,
            campaignSectionMode: n.campaignSectionMode,
            hasSelectionChanged: !0,
          });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
