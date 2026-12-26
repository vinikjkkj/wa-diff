__d(
  "AdsPENavSectionToSelectionSelectorMap",
  [
    "AdsAdObjectIDUtils",
    "AdsSelectionLevelSelectors",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsMgmtAdgroupAllSelectedSelector",
    "adsMgmtAdgroupSelectedIdsSelector",
    "adsMgmtAdgroupSelectionSelector",
    "adsMgmtCampaignAllSelectedSelector",
    "adsMgmtCampaignGroupAllSelectedSelector",
    "adsMgmtCampaignGroupSelectedIdsSelector",
    "adsMgmtCampaignGroupSelectionSelector",
    "adsMgmtCampaignSelectedIdsSelector",
    "adsMgmtCampaignSelectionSelector",
    "adsPENavSectionToSelectionSelectorMapUtils",
    "immutable",
    "navSectionSelectorUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("adsCreateStoreSelector")(
        [],
        function (t) {
          return t;
        },
        { name: i.id + ".sourceNavSectionSelector" },
      ),
      u = (e = r("adsCreateSelector"))(
        [
          r("adsCreateStoreSelector")(
            [],
            function (t) {
              return t;
            },
            { name: i.id },
          ),
          r("adsMgmtAdgroupAllSelectedSelector"),
          r("adsMgmtCampaignAllSelectedSelector"),
          r("adsMgmtCampaignGroupAllSelectedSelector"),
        ],
        function (t, n, r, o) {
          switch (t) {
            case "L1":
              return n;
            case "L2":
              return r;
            case "L3":
              return o;
          }
          return !1;
        },
        { name: i.id + ".selectAllClickedSelector" },
      ),
      c = e(
        [s, o("AdsSelectionLevelSelectors").adsEditorLevelSelector],
        function (t, n) {
          return o("navSectionSelectorUtils").navSection(t, n);
        },
        { name: i.id + ".navSectionSelector" },
      ),
      d = e(
        [
          c,
          o("adsMgmtAdgroupSelectedIdsSelector")
            .adsMgmtAdgroupSelectedIdsSelector,
          o("adsMgmtCampaignSelectedIdsSelector")
            .adsMgmtCampaignSelectedIdsSelector,
          o("adsMgmtCampaignGroupSelectedIdsSelector")
            .adsMgmtCampaignGroupSelectedIdsSelector,
        ],
        function (t, n, r, a) {
          return o("adsPENavSectionToSelectionSelectorMapUtils").selectedIDs(
            t,
            n,
            r,
            a,
          );
        },
        { name: i.id + ".selectedIDsSelector" },
      ),
      m = e(
        [s, o("AdsSelectionLevelSelectors").adsEditorLevelSelector],
        function (t, n) {
          return t !== "PACKAGE_AD_CREATION"
            ? t
            : n === "ad"
              ? "L1"
              : n === "ad_set"
                ? "L2"
                : n === "campaign"
                  ? "L3"
                  : null;
        },
        { name: i.id + ".strongSelectionSourceSectionSelector" },
      ),
      p = e(
        [
          m,
          o("adsMgmtAdgroupSelectedIdsSelector")
            .adsMgmtAdgroupSelectedIdsSelector,
          o("adsMgmtCampaignSelectedIdsSelector")
            .adsMgmtCampaignSelectedIdsSelector,
          o("adsMgmtCampaignGroupSelectedIdsSelector")
            .adsMgmtCampaignGroupSelectedIdsSelector,
        ],
        function (t, n, r, a) {
          return t === "L1"
            ? o("AdsAdObjectIDUtils").fromFBIDsAndAdObjectLevel(n, "ad")
            : t === "L2"
              ? o("AdsAdObjectIDUtils").fromFBIDsAndAdObjectLevel(r, "ad_set")
              : t === "L3"
                ? o("AdsAdObjectIDUtils").fromFBIDsAndAdObjectLevel(
                    a,
                    "campaign",
                  )
                : [];
        },
        { name: i.id + ".selectedStrongIDsSelector" },
      ),
      _ = e(
        [
          r("adsCreateStoreSelector")(
            [],
            function (t) {
              return t;
            },
            { name: i.id },
          ),
          r("adsMgmtAdgroupSelectionSelector"),
          r("adsMgmtCampaignSelectionSelector"),
          r("adsMgmtCampaignGroupSelectionSelector"),
        ],
        function (t, n, o, a) {
          switch (t) {
            case "L1":
              return n;
            case "L2":
              return o;
            case "L3":
              return a;
          }
          return r("immutable").OrderedSet();
        },
        { name: i.id + ".selectionSelector" },
      );
    ((l.sourceNavSectionSelector = s),
      (l.selectAllClickedSelector = u),
      (l.navSectionSelector = c),
      (l.selectedIDsSelector = d),
      (l.selectedStrongIDsSelector = p),
      (l.selectionSelector = _));
  },
  98,
);
