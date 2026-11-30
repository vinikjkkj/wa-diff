__d(
  "adsUEditorCampaignsForSelectedCampaignGroupsSelector_SLOW",
  ["adsCreateStoreSelector", "adsUEditorSlowSelectorsLogging"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreSelector")(
        function (e) {
          var t = e.campaignsForSelectedCampaignGroupsSelector;
          return t.getStores();
        },
        function (t) {
          var e = t.campaignsForSelectedCampaignGroupsSelector;
          return o("adsUEditorSlowSelectorsLogging").checkAndLogCampaignError(
            e(),
          );
        },
        {
          name:
            i.id + ".adsUEditorCampaignsForSelectedCampaignGroupsSelector_SLOW",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
