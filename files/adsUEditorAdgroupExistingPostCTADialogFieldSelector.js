__d(
  "adsUEditorAdgroupExistingPostCTADialogFieldSelector",
  [
    "AdsAssetFeedUtils",
    "AdsUEditorAdgroupBulkSelectors",
    "AdsUEditorAdgroupExistingPostCTACommonSelectors",
    "AdsUEditorAdgroupSelectors",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsUEditorAccountIDSelector",
    "adsUEditorSelectedAdgroupIDsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
      [
        o("AdsUEditorAdgroupExistingPostCTACommonSelectors")
          .existingPostCTABulkObjectSelector,
        r("adsUEditorSelectedAdgroupIDsSelector"),
        o("AdsUEditorAdgroupSelectors").adgroups.everyPlainObject(
          o("AdsAssetFeedUtils").isPACAdgroupFromRecord,
        ),
        r("adsUEditorAccountIDSelector"),
        o("AdsUEditorSelectors").adgroup.bulkByAccessorToJS(function (e) {
          return e.effective_status;
        }),
        o("AdsUEditorAdgroupBulkSelectors").pageID,
      ],
      function (t, n, r, o, a, i) {
        return s(t, n, r, o, a, i);
      },
      { name: i.id + ".adsUEditorAdgroupExistingPostCTADialogFieldSelector" },
    );
    function s(e, t, n, r, o, a) {
      return e.map(function (e) {
        var i = e.bulkDisplayCTALink,
          l = e.bulkDisplayCTAType,
          s = e.bulkPostCTADefaulting,
          u = e.bulkPostCTALink,
          c = e.bulkPostCTAType,
          d = e.hasDisplayCTALinkError,
          m = e.isCTAPreSelected,
          p = e.isInExistingPostRemoveSmctaFlow,
          _ = e.objective,
          f = e.pagePostIDs,
          g = e.preSelectedCTAType,
          h = e.showCTAAlbum,
          y = e.showCTAMultiPhoto;
        return {
          bulkDisplayCTALink: i,
          bulkDisplayCTAType: l,
          bulkPostCTALink: u,
          bulkPostCTAType: c,
          bulkPostCTADefaulting: s,
          hasDisplayCTALinkError: d,
          isCTAPreSelected: m,
          isInExistingPostRemoveSmctaFlow: p,
          isPACAdgroup: n,
          objective: _,
          pagePostIDs: f,
          preSelectedCTAType: g,
          runStatus: o,
          showCTAMultiPhoto: y,
          showCTAAlbum: h,
          adgroupIDs: t,
          accountID: r,
          bulkPageID: a,
        };
      });
    }
    ((l.adsUEditorAdgroupExistingPostCTADialogFieldSelector = e),
      (l.adsUEditorAdgroupExistingPostCTADialogFieldLogic = s));
  },
  98,
);
