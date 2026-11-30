__d(
  "adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector",
  [
    "LoadObject",
    "adsCreateSelector",
    "adsIsPACSupportedForAdWithExistingPost",
    "adsPlacementCustomizationConvertPostAdToPAC",
    "adsUEditorAdgroupExistingPostCTADialogFieldSelector",
    "adsUEditorPlacementCustomizationAssetFeedSpecForAdWithPostSelector",
    "adsUEditorSelectedAdgroupsSelector",
    "first",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsUEditorSelectedAdgroupsSelector"),
          r(
            "adsUEditorPlacementCustomizationAssetFeedSpecForAdWithPostSelector",
          ),
          o("adsUEditorAdgroupExistingPostCTADialogFieldSelector")
            .adsUEditorAdgroupExistingPostCTADialogFieldSelector,
        ],
        function (t, n, o) {
          var e = t.length > 0 ? r("first")(t) : null;
          if (e == null || !r("adsIsPACSupportedForAdWithExistingPost")(e))
            return r("LoadObject").withValue(null, { creatorModuleID: i.id });
          if (o.isLoading())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(o, i.id),
            );
          if (n.isLoading())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(n, i.id),
            );
          var a = n.hasValue() ? n.getValue() : null,
            l = o.hasValue() ? o.getValue() : null;
          return a != null
            ? r("LoadObject").withValue(
                r("adsPlacementCustomizationConvertPostAdToPAC")(
                  e,
                  a,
                  l && l.objective,
                ),
                { creatorModuleID: i.id },
              )
            : r("LoadObject").withValue(null, { creatorModuleID: i.id });
        },
        {
          name:
            i.id +
            ".adsUEditorPlacementCustomizationPACAdgroupForPostAdSelector",
        },
      ),
      s = e;
    l.default = s;
  },
  98,
);
