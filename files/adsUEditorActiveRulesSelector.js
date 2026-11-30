__d(
  "adsUEditorActiveRulesSelector",
  [
    "adsCreateActiveRulesSelector",
    "adsCreateSelector",
    "adsUEditorSelectedAdgroupIDsSelector",
    "adsUEditorSelectedCampaignGroupIDsSelector",
    "adsUEditorSelectedCampaignIDsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateActiveRulesSelector")(
        o("adsUEditorSelectedCampaignGroupIDsSelector")
          .adsUEditorSelectedCampaignGroupIDsSelector,
      ),
      s = r("adsCreateActiveRulesSelector")(
        r("adsUEditorSelectedCampaignIDsSelector"),
      ),
      u = r("adsCreateActiveRulesSelector")(
        r("adsUEditorSelectedAdgroupIDsSelector"),
      ),
      c = r("adsCreateSelector")(
        [
          e,
          o("adsUEditorSelectedCampaignGroupIDsSelector")
            .adsUEditorSelectedCampaignGroupIDsSelector,
        ],
        function (t, n) {
          return { activeRules: t, selectedAdObjectIDs: n };
        },
        { name: i.id + ".adsRulesGetCampaignGroupActiveRulesSelector" },
      ),
      d = r("adsCreateSelector")(
        [s, r("adsUEditorSelectedCampaignIDsSelector")],
        function (t, n) {
          return { activeRules: t, selectedAdObjectIDs: n };
        },
        { name: i.id + ".adsRulesGetCampaignActiveRulesSelector" },
      ),
      m = r("adsCreateSelector")(
        [u, r("adsUEditorSelectedAdgroupIDsSelector")],
        function (t, n) {
          return { activeRules: t, selectedAdObjectIDs: n };
        },
        { name: i.id + ".adsRulesGetAdgroupActiveRulesSelector" },
      );
    ((l.adsRulesGetCampaignGroupActiveRulesSelector = c),
      (l.adsRulesGetCampaignActiveRulesSelector = d),
      (l.adsRulesGetAdgroupActiveRulesSelector = m));
  },
  98,
);
