__d(
  "AdsEditorSelectors",
  [
    "AdsAccountStore",
    "AdsAdObjectIDUtils",
    "AdsAdObjectsSelectors",
    "AdsDMLQueryHandler_DerivedDataBase",
    "AdsEditorSelectedIDsSelector",
    "AdsObjectTypeUtils",
    "AdsObjectTypes",
    "AdsSelectionLevelSelectors",
    "AdsSelectorUtils",
    "LoadObject",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsUEditorCrepeCurrentLevelIDsSelector",
    "adsUEditorCrepeCurrentLevelSelector",
    "adsUEditorInjectEditingCampaignGroupContext",
    "gkx",
    "isFalsey",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(e, t) {
      return e
        .filter(function (e) {
          return o("AdsAdObjectIDUtils").isStrongAdObjectIDAtLevel(e, t);
        })
        .map(o("AdsAdObjectIDUtils").toFBID);
    }
    var d = (u = r("adsCreateStoreSelector"))(
        (s = o(
          "AdsAdObjectsSelectors",
        )).getChildAdObjectIDsLoadObjectSelector.getStores(),
        function (t) {
          var e = t.accountID,
            n = t.currentIDs,
            a = t.objectType;
          switch (a) {
            case r("AdsObjectTypes").CAMPAIGN:
              return o(
                "AdsAdObjectsSelectors",
              ).getChildAdObjectIDsLoadObjectSelector({
                accountID: e,
                campaignIDs: n,
                adObjectLevel: "ad",
              });
            case r("AdsObjectTypes").CAMPAIGN_GROUP:
              return o(
                "AdsAdObjectsSelectors",
              ).getChildAdObjectIDsLoadObjectSelector({
                accountID: e,
                campaignGroupIDs: n,
                adObjectLevel: "ad",
              });
          }
          return r("LoadObject").empty({ creatorModuleID: i.id });
        },
        { name: i.id + ".getAdgroupIDsForSelection" },
      ),
      m = u(
        [].concat(
          s.getChildAdObjectIDsLoadObjectSelector.getStores(),
          s.getParentAdObjectIDsLoadObjectSelector.getStores(),
        ),
        function (t) {
          var e = t.accountID,
            n = t.currentIDs,
            a = t.objectType;
          switch (a) {
            case r("AdsObjectTypes").CAMPAIGN_GROUP:
              return o(
                "AdsAdObjectsSelectors",
              ).getChildAdObjectIDsLoadObjectSelector({
                accountID: e,
                campaignGroupIDs: n,
                adObjectLevel: "ad_set",
              });
            case r("AdsObjectTypes").ADGROUP:
              return o(
                "AdsAdObjectsSelectors",
              ).getParentAdObjectIDsLoadObjectSelector({
                adgroupIDs: n,
                adObjectLevel: "ad_set",
              });
          }
          return r("LoadObject").empty({ creatorModuleID: i.id });
        },
        { name: i.id + ".getCampaignsIDsForSelection" },
      ),
      p = u(
        s.getParentAdObjectIDsLoadObjectSelector.getStores(),
        function (t) {
          var e = t.currentIDs,
            n = t.objectType;
          switch (n) {
            case r("AdsObjectTypes").CAMPAIGN:
              return o(
                "AdsAdObjectsSelectors",
              ).getParentAdObjectIDsLoadObjectSelector({
                campaignIDs: e,
                adObjectLevel: "campaign",
              });
            case r("AdsObjectTypes").ADGROUP:
              return o(
                "AdsAdObjectsSelectors",
              ).getParentAdObjectIDsLoadObjectSelector({
                adgroupIDs: e,
                adObjectLevel: "campaign",
              });
          }
          return r("LoadObject").empty({ creatorModuleID: i.id });
        },
        { name: i.id + ".getCampaignGroupsIDsForSelection" },
      ),
      _ = {
        adgroupIDs: r("LoadObject").loading({ creatorModuleID: i.id }),
        campaignIDs: r("LoadObject").loading({ creatorModuleID: i.id }),
        campaignGroupIDs: r("LoadObject").loading({ creatorModuleID: i.id }),
      },
      f = r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccountID,
          r("adsUEditorInjectEditingCampaignGroupContext")(
            r("adsUEditorCrepeCurrentLevelSelector"),
          ),
          r("adsUEditorInjectEditingCampaignGroupContext")(
            r("adsUEditorCrepeCurrentLevelIDsSelector"),
          ),
        ],
        function (t, n, a) {
          if (r("isFalsey")(t)) return _;
          var e = r("nullthrows")(o("AdsObjectTypeUtils").fromObjectLevel(n));
          return {
            adgroupIDs: d({ accountID: t, currentIDs: a, objectType: e }),
            campaignIDs: m({ accountID: t, currentIDs: a, objectType: e }),
            campaignGroupIDs: p({ accountID: t, currentIDs: a, objectType: e }),
          };
        },
        { name: i.id + ".getAdObjectIDsForSelectionCrepeSelector" },
      ),
      g = u(
        [].concat(
          (e || (e = o("AdsSelectorUtils"))).getStores([
            o("AdsSelectionLevelSelectors").adsEditorLevelSelector,
            o("AdsEditorSelectedIDsSelector").AdsEditorSelectedIDsSelector,
            o("AdsEditorSelectedIDsSelector")
              .AdsEditorSelectedStrongIDsSelector,
            d,
            m,
            p,
          ]),
          [r("AdsAccountStore")],
        ),
        function () {
          var e = r("AdsAccountStore").getSelectedAccountID();
          if (r("isFalsey")(e)) return _;
          var t = o("AdsSelectionLevelSelectors").adsEditorLevelSelector(),
            n = o("AdsObjectTypeUtils").getAdLevelFromObjectLevel(t),
            a;
          r("gkx")("14425")
            ? (a = c(
                o(
                  "AdsEditorSelectedIDsSelector",
                ).AdsEditorSelectedStrongIDsSelector(r("nullthrows")(n)),
                t,
              ))
            : (a = o(
                "AdsEditorSelectedIDsSelector",
              ).AdsEditorSelectedIDsSelector(r("nullthrows")(n)));
          var i = r("nullthrows")(o("AdsObjectTypeUtils").fromObjectLevel(t));
          return {
            adgroupIDs: d({ accountID: e, currentIDs: a, objectType: i }),
            campaignIDs: m({ accountID: e, currentIDs: a, objectType: i }),
            campaignGroupIDs: p({ accountID: e, currentIDs: a, objectType: i }),
          };
        },
        { name: i.id + ".getAdObjectIDsForSelectionSelector" },
      ),
      h = o("AdsDMLQueryHandler_DerivedDataBase").modularLoader(function (e) {
        return g.getStores(e);
      }, g);
    ((l.getAdObjectIDsForSelectionCrepeSelector = f),
      (l.getAdObjectIDsForSelectionSelector = g),
      (l.dmlGetAdObjectIDsForSelectionSelector = h));
  },
  98,
);
