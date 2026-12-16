__d(
  "AdsCFXReceiptDialogChangeCampaignGroupSectionModeReducerPlugin",
  ["AdsCFConstants"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e;
          return t.merge({
            campaignGroupSectionMode: n.campaignGroupSectionMode,
            campaignSectionMode:
              o("AdsCFConstants").QuickCreateSectionMode.CREATE_NEW_CAMPAIGN,
            adgroupSectionMode:
              n.shouldCreateAdgroup === !0
                ? o("AdsCFConstants").QuickCreateSectionMode.CREATE_NEW_ADGROUP
                : t.adgroupSectionMode,
            hasSelectionChanged: !0,
            overRideCampaignGroupSectionMode:
              (e = n.overRideCampaignGroupSectionMode) != null ? e : !1,
          });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
