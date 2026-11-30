__d(
  "adsUEditorSelectedCampaignGroupIDsSelector",
  ["AdsAdObjectIDUtils", "adsCreateSelector", "adsCreateStoreSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreSelector")(
        function (e) {
          var t = e.selectedCampaignGroupIDsSelector;
          return t.getStores();
        },
        function (t) {
          var e = t.selectedCampaignGroupIDsSelector;
          return e();
        },
        {
          isGetStoresPure: !0,
          name: i.id + ".adsUEditorSelectedCampaignGroupIDsSelector",
        },
      ),
      s = r("adsCreateSelector")(
        [e],
        function (t) {
          return t.map(o("AdsAdObjectIDUtils").fromCampaignGroupFBID);
        },
        { name: i.id + ".adsUEditorSelectedCampaignGroupStrongIDsSelector" },
      );
    ((l.adsUEditorSelectedCampaignGroupIDsSelector = e),
      (l.adsUEditorSelectedCampaignGroupStrongIDsSelector = s));
  },
  98,
);
