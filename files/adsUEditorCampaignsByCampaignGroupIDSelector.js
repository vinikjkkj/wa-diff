__d(
  "adsUEditorCampaignsByCampaignGroupIDSelector",
  [
    "adsCampaignGroupBudgetCampaignsByCampaignGroupIDMapper",
    "adsCreateSelector",
    "adsUEditorCampaignsForSelectedCampaignGroupsSelector_SLOW",
    "adsUEditorSelectedCampaignGroupIDsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("adsUEditorSelectedCampaignGroupIDsSelector")
            .adsUEditorSelectedCampaignGroupIDsSelector,
          r("adsUEditorCampaignsForSelectedCampaignGroupsSelector_SLOW"),
        ],
        function (t, n) {
          return n.mapValue(function (e) {
            var n = e.filter(Boolean);
            return n.some(function (e) {
              return !e.campaign_id;
            }) && t.length === 1
              ? new Map([[t[0], n]])
              : r("adsCampaignGroupBudgetCampaignsByCampaignGroupIDMapper")(
                  t,
                  n,
                );
          });
        },
        { name: i.id + ".adsUEditorCampaignsByCampaignGroupIDSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
