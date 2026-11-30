__d(
  "adsUEditorPlacementCustomizationVideoAssetSelector",
  [
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedFieldUtils",
    "AdsAssetFeedVideoAssetsUtils",
    "AdsInteractiveComponentConstants",
    "AdsPlacementAssetCustomizationTypes",
    "AdsPlacementCustomizationConstants",
    "AdsPlacementCustomizationDataUtils",
    "AdsUEditorSelectors",
    "AdsVideoAssetSelectors",
    "LoadObject",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "adsUEditorPlacementCustomizationBackgroundColorSelector",
    "adsUEditorPlacementCustomizationDefaultMediaAssetLabelSelector",
    "adsUEditorPlacementCustomizationInteractiveComponentSelector",
    "adsUEditorPlacementCustomizationValidPlacementsByMediaSelector",
    "adsUEditorSelectedAdgroupPlainObjectsSelector",
    "first",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [r("adsUEditorSelectedAdgroupPlainObjectsSelector")],
        function (t) {
          var e = t != null ? r("first")(t) : null;
          if (e != null) {
            var n,
              o =
                (n = e.creative) == null || (n = n.asset_feed_spec) == null
                  ? void 0
                  : n.videos;
            return o != null ? r("immutable").fromJS(o) : o;
          }
        },
        { name: i.id + ".assetFeedVideoAssetSelector" },
      ),
      s = r("adsCreateSelector")(
        [
          o("AdsVideoAssetSelectors").videoAssetsSelector,
          o("AdsVideoAssetSelectors").assetFeedVideoListSelector,
        ],
        function (t, n) {
          if (t.isLoading())
            return r("LoadObject").loading({ creatorModuleID: i.id });
          if (!t.hasValue() || n == null || n.size === 0)
            return r("LoadObject").withValue(r("immutable").Map(), {
              creatorModuleID: i.id,
            });
          var e = t.getValueEnforcing();
          return r("LoadObject").withValue(
            n.reduce(function (t, n) {
              var a = o("AdsAssetFeedFieldUtils").getAssetFieldStringValue(
                n,
                "video_id",
              );
              if (a != null) {
                var i = e.get(a);
                if (i == null || i.format !== "video") return t;
                var l = babelHelpers.extends({}, i),
                  s = n.get("thumbnail_url");
                (s == null || typeof s == "string") &&
                  ((l.thumbnailUrl = s),
                  (l.thumbnailSource = o(
                    "AdsAssetFeedVideoAssetsUtils",
                  ).getVideoThumbnailSource(n)));
                var u = n.get("adlabels");
                return u != null && u instanceof r("immutable").List
                  ? u.reduce(function (e, t) {
                      return e.set(t.get("name"), l);
                    }, t)
                  : t.set(
                      o("AdsPlacementCustomizationConstants").NO_ADLABEL,
                      l,
                    );
              }
              return t;
            }, r("immutable").Map()),
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".videoAssetsByAdlabelSelector" },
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
          e,
          s,
          r("adsUEditorPlacementCustomizationDefaultMediaAssetLabelSelector"),
          r("adsUEditorPlacementCustomizationValidPlacementsByMediaSelector"),
          r("adsUEditorPlacementCustomizationInteractiveComponentSelector"),
          r("adsUEditorPlacementCustomizationBackgroundColorSelector"),
        ],
        function (t, n, a, l, s, u, c) {
          var e = l.defaultMediaFormat,
            d = l.defaultMediaLabel;
          if (a.isLoading())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(a, i.id),
            );
          if (n == null || !a.hasValue() || t == null)
            return r("LoadObject").withValue(r("immutable").Map(), {
              creatorModuleID: i.id,
            });
          var m = a.getValueEnforcing();
          return m == null
            ? r("LoadObject").withValue(r("immutable").Map(), {
                creatorModuleID: i.id,
              })
            : r("LoadObject").withValue(
                m.reduce(function (t, a, i) {
                  var l;
                  if (a.format !== "video") return t;
                  var m = babelHelpers.extends({}, a, {
                      backgroundColor: c.get(i),
                      interactiveComponents: u.get(i),
                      pollComponentSpec:
                        (l = u.get(i)) == null
                          ? void 0
                          : l
                              .filter(function (e) {
                                return (
                                  e.get("type") ===
                                  o("AdsInteractiveComponentConstants")
                                    .INTERACTIVE_COMPONENT_POLL_TYPE
                                );
                              })
                              .get(0),
                    }),
                    p = {
                      adlabel: i,
                      format: o("AdsPlacementAssetCustomizationTypes")
                        .AdsPlacementCustomizationMediaFormatVideo,
                      isCustomized:
                        d != null
                          ? e !== "video" ||
                            o(
                              "AdsPlacementCustomizationDataUtils",
                            ).isAssetCustomized(n, d, i)
                          : !1,
                      validPlacements: s.get(i) || r("immutable").List(),
                      value: m,
                    };
                  return t.set(i, p);
                }, r("immutable").Map()),
                { creatorModuleID: i.id },
              );
        },
        { name: i.id + ".adsUEditorPlacementCustomizationVideoAssetSelector" },
      ),
      c = u;
    l.default = c;
  },
  98,
);
