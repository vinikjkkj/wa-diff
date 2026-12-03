__d(
  "adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelector",
  [
    "AdsAccountStore",
    "AdsCampaignCombinedListStore",
    "adsCreateSelector",
    "adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelectorUtils",
    "adsStoreFlattenLists",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("AdsCampaignCombinedListStore").getForCampaignGroupsSelector,
          r("AdsAccountStore").getSelectedAccountID,
        ],
        function (t, n) {
          return o(
            "adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelectorUtils",
          ).adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsMap(t, n);
        },
        {
          name:
            i.id +
            ".adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsMapSelector",
        },
      ),
      s = r("adsCreateSelector")(
        [e],
        function (t) {
          return function (e) {
            var n = t(e);
            return r("adsStoreFlattenLists")(n);
          };
        },
        {
          name:
            i.id + ".adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelector",
        },
      );
    function u(e, t) {
      var n = o(
        "adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelectorUtils",
      ).adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsMap(e, t);
      return function (e) {
        return r("adsStoreFlattenLists")(n(e));
      };
    }
    ((l.adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsMapSelector = e),
      (l.adsMgmtGetChildrenCampaignIDsForCampaignGroupIDsSelector = s),
      (l.adsMgmtGetLoadedChildrenCampaignIDs = u));
  },
  98,
);
