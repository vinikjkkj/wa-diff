__d(
  "adsMgmtViewportInfoSelector",
  [
    "AdsAccountStore",
    "AdsInsightsTableViewSelectors",
    "AdsPEAdgroupVisibleIDsSelectors",
    "AdsPECampaignGroupVisibleIDsSelectors",
    "AdsPECampaignVisibleIDsSelectors",
    "adsCreateSelector",
    "adsMgmtIsStartYourDaySelectors",
    "adsMgmtViewportInfoSelectorUtils",
    "adsMgmtViewportSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("AdsInsightsTableViewSelectors").viewSelector,
          r("adsMgmtViewportSelector"),
          r("AdsPECampaignGroupVisibleIDsSelectors").visibleIDsSelector,
          r("AdsPECampaignVisibleIDsSelectors").visibleIDsSelector,
          r("AdsPEAdgroupVisibleIDsSelectors").visibleIDsSelector,
          r("AdsAccountStore").getSelectedAccountID,
          o("adsMgmtIsStartYourDaySelectors")
            .adsMgmtIsStartYourDaySectionSelector,
        ],
        function (t, n, r, a, i, l, s) {
          return o("adsMgmtViewportInfoSelectorUtils").adsMgmtViewportInfo(
            t(),
            n,
            r,
            a,
            i,
            l,
            s,
          );
        },
        { name: i.id + ".adsMgmtViewportInfoSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
