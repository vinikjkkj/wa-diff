__d(
  "adsCreativeAssetGroupsSpecSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsUEditorSelectors",
    "adsCreateSelector",
    "adsCreativeAssetGroupsSpecSelectorUtils",
    "adsGetUniformValueSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
      [
        r("adsGetUniformValueSelector")(
          o("AdsUEditorSelectors").adgroup.bulkByAccessor(
            r("AdsAdgroupRecordAccessors").creative_asset_groups_spec.get,
          ),
          null,
        ),
      ],
      function (t) {
        return o(
          "adsCreativeAssetGroupsSpecSelectorUtils",
        ).adsCreativeAssetGroups(t);
      },
      { name: i.id + ".adsCreativeAssetGroupsSelector" },
    );
    l.adsCreativeAssetGroupsSelector = e;
  },
  98,
);
