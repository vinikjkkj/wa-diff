__d(
  "adsImageAssetsForStaticAdgroupWithPostSelector",
  [
    "AdsImageAssetSelectors",
    "AdsImageIDClasses",
    "AdsPlacementAssetCustomizationTypes",
    "LoadObject",
    "adsCreateSelector",
    "adsImageIDForStaticAdgroupWithPostSelector",
    "fullSizeImageMapSelector",
    "imageDimensionsMapSelector",
    "imageNameMapSelector",
    "immutable",
    "observeRuntimeType",
    "thumbnailURLMapSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsImageIDForStaticAdgroupWithPostSelector"),
          r("fullSizeImageMapSelector"),
          r("imageNameMapSelector"),
          r("imageDimensionsMapSelector"),
          r("thumbnailURLMapSelector"),
        ],
        function (t, n, a, l, s) {
          var e = r("immutable").Map(),
            u = t != null && !t.isEmpty() ? t : null;
          return u == null
            ? r("LoadObject").withValue(e, { creatorModuleID: i.id })
            : n.some(function (e) {
                  return e.isLoading();
                }) ||
                a.some(function (e) {
                  return e.isLoading();
                }) ||
                s.some(function (e) {
                  return e.isLoading();
                }) ||
                l.some(function (e) {
                  return e != null && e.isLoading();
                })
              ? r("LoadObject").loading({ creatorModuleID: i.id })
              : r("LoadObject").withValue(
                  u.reduce(function (t, i, u) {
                    var c;
                    if (i instanceof o("AdsImageIDClasses").AdsAccountImageID) {
                      var d = s.get(i).map(function (e) {
                          var t;
                          return (
                            e.url ||
                            ((t = e.displayImage) == null ? void 0 : t.url) ||
                            e
                          );
                        }),
                        m = i.getHash(),
                        p = n.get(i),
                        _ = a.get(i);
                      (r("observeRuntimeType")(
                        p,
                        "adsImageAssetsForStaticAdgroupWithPostSelector.image",
                      ),
                        r("observeRuntimeType")(
                          _,
                          "adsImageAssetsForStaticAdgroupWithPostSelector.name",
                        ),
                        (c = o(
                          "AdsImageAssetSelectors",
                        ).getAssetForAccountImage(m, p, _, d)));
                    } else if (
                      i instanceof o("AdsImageIDClasses").AdsExternalImageID
                    ) {
                      var f = l.get(i);
                      c =
                        f != null
                          ? o(
                              "AdsImageAssetSelectors",
                            ).getAssetForExternalImage(i.getUrl(), f)
                          : null;
                    }
                    if (c == null || c.format !== "image") return e;
                    var g = babelHelpers.extends({}, c, {
                        backgroundColor: null,
                        pollComponentSpec: null,
                      }),
                      h = {
                        adlabel: u,
                        format: o("AdsPlacementAssetCustomizationTypes")
                          .AdsPlacementCustomizationMediaFormatImage,
                        isCustomized: !1,
                        validPlacements: r("immutable").List(),
                        value: g,
                      };
                    return t.set(u, h);
                  }, e),
                  { creatorModuleID: i.id },
                );
        },
        { name: i.id + ".adsImageAssetsForStaticAdgroupWithPostSelector" },
      ),
      s = e,
      u = s;
    l.default = u;
  },
  98,
);
