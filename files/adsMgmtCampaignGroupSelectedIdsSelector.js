__d(
  "adsMgmtCampaignGroupSelectedIdsSelector",
  ["AdsMgmtCampaignGroupSelectionProvider", "adsCreateSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsMgmtCampaignGroupSelectionProvider").toFluxSelector(),
      s = r("adsCreateSelector")(
        [e],
        function (t) {
          var e = t.cachedSelectedIDs;
          return e;
        },
        { name: i.id + ".adsMgmtCampaignGroupSelectedIdsSelector" },
      );
    l.adsMgmtCampaignGroupSelectedIdsSelector = s;
  },
  98,
);
