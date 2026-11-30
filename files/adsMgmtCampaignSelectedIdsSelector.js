__d(
  "adsMgmtCampaignSelectedIdsSelector",
  ["AdsMgmtCampaignSelectionProvider", "adsCreateSelector"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("AdsMgmtCampaignSelectionProvider").toFluxSelector(),
      s = r("adsCreateSelector")(
        [e],
        function (t) {
          var e = t.cachedSelectedIDs;
          return e;
        },
        { name: i.id + ".adsMgmtCampaignSelectedIdsSelector" },
      );
    l.adsMgmtCampaignSelectedIdsSelector = s;
  },
  98,
);
