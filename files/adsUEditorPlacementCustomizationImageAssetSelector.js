__d(
  "adsUEditorPlacementCustomizationImageAssetSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsImagePlacementAssetCustomizationSelectors",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementCustomizationDataUtils",
    "AdsUEditorSelectors",
    "LoadObject",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "adsUEditorPlacementCustomizationDefaultMediaAssetLabelSelector",
    "adsUEditorPlacementCustomizationInteractiveComponentSelector",
    "adsUEditorPlacementCustomizationValidPlacementsByMediaSelector",
    "adsUEditorSelectedAdgroupPlainObjectsSelector",
    "first",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Map(),
      s = r("adsCreateSelector")(
        [r("adsUEditorSelectedAdgroupPlainObjectsSelector")],
        function (t) {
          var e = t != null ? r("first")(t) : null;
          if (e != null) {
            var n,
              o =
                (n = e.creative) == null || (n = n.asset_feed_spec) == null
                  ? void 0
                  : n.images;
            return o != null ? r("immutable").fromJS(o) : o;
          }
        },
        { name: i.id + ".imageAssetsSelector" },
      ),
      u = r("adsCreateSelector")(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").adgroup.bulkByAccessor(
              r("AdsAdgroupRecordAccessors").creative.asset_feed_spec
                .asset_customization_rules.get,
            ),
            null,
          ),
          s,
          r("adsUEditorPlacementCustomizationDefaultMediaAssetLabelSelector"),
          o("AdsImagePlacementAssetCustomizationSelectors")
            .placementAssetSelectorImageAssetsSelector,
          r("adsUEditorPlacementCustomizationValidPlacementsByMediaSelector"),
          o("AdsImagePlacementAssetCustomizationSelectors")
            .backgroundColorsByAssetSelector,
          o("AdsImagePlacementAssetCustomizationSelectors")
            .cropsByAssetSelector,
          r("adsUEditorPlacementCustomizationInteractiveComponentSelector"),
        ],
        function (n, a, l, s, u, c, d, m) {
          var t = l.defaultMediaFormat,
            p = l.defaultMediaLabel;
          if (s.isLoading())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(s, i.id),
            );
          if (n == null || !s.hasValue() || a == null)
            return r("LoadObject").withValue(e, { creatorModuleID: i.id });
          var _ = s.getValueEnforcing();
          return _ == null
            ? r("LoadObject").withValue(e, { creatorModuleID: i.id })
            : r("LoadObject").withValue(
                _.reduce(function (e, n, i) {
                  if (n.format !== "image") return e;
                  var l = m.get(i),
                    s = babelHelpers.extends({}, n, {
                      backgroundColor: c.get(i),
                      crops: d != null ? d.get(i) : null,
                      interactiveComponents: l,
                    });
                  return e.set(i, {
                    adlabel: i,
                    format: o("AdsPlacementAssetCustomizationTypes")
                      .AdsPlacementCustomizationMediaFormatImage,
                    isCustomized:
                      p != null
                        ? t !== "image" ||
                          o(
                            "AdsPlacementCustomizationDataUtils",
                          ).isAssetCustomized(a, p, i)
                        : !1,
                    validPlacements: u.get(i) || r("immutable").List(),
                    value: s,
                  });
                }, r("immutable").Map()),
                { creatorModuleID: i.id },
              );
        },
        { name: i.id + ".adsUEditorPlacementCustomizationImageAssetSelector" },
      ),
      c = u;
    l.default = c;
  },
  98,
);
