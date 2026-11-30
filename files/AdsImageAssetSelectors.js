__d(
  "AdsImageAssetSelectors",
  [
    "invariant",
    "AdsAdgroupSemanticFields",
    "AdsAssetSelectorsUtils",
    "AdsImageDimensionProvider",
    "AdsImageIDClasses",
    "AdsImageInfoStore",
    "AdsShutterstockImageByIDStore",
    "AdsUEditorSelectors",
    "LoadObject",
    "ShutterstockImageUtils",
    "adsCreateMapSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "immutable",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = r("AdsImageDimensionProvider").toFluxStore();
    function m(e, t, n) {
      if (!t.hasValue()) return null;
      var r = t.getValueEnforcing(),
        o = r.height,
        a = r.width,
        i =
          n != null
            ? {
                stockImageID: n,
                thumbHeight: o,
                thumbWidth: a,
                previewUrl: e,
                previewHeight: o,
                previewWidth: a,
              }
            : null;
      return babelHelpers.extends({}, i, {
        format: "image",
        hash: null,
        name: null,
        url: e,
        width: a,
        height: o,
      });
    }
    function p(e, t, n, r, o) {
      var a, i, l, s;
      return (
        o === void 0 && (o = null),
        t.hasValue()
          ? {
              format: "image",
              hash: e,
              name: n.hasValue() ? n.getValueEnforcing() : null,
              url: t.getValueEnforcing().get("url"),
              width: t.getValueEnforcing().get("width"),
              height: t.getValueEnforcing().get("height"),
              stockImageID: null,
              isSphericalPhoto: t.getValueEnforcing().get("isSphericalPhoto"),
              thumbnailURL: r.hasValue() ? r.getValueEnforcing() : null,
              thumbHeight:
                (a = o) != null && a.hasValue()
                  ? (i = o) == null
                    ? void 0
                    : i.getValueEnforcing().displayImage.height
                  : null,
              thumbWidth:
                (l = o) != null && l.hasValue()
                  ? (s = o) == null
                    ? void 0
                    : s.getValueEnforcing().displayImage.width
                  : null,
            }
          : null
      );
    }
    var _ = (e = r("adsCreateStoreSelector"))(
        [],
        function (t) {
          return t == null ? void 0 : t.assetImageIDs;
        },
        { name: i.id + ".imageAssetIDsSelector" },
      ),
      f = r("adsCreateSelector")(
        [_],
        function (t) {
          return t ? Array.from(t.values()) : [];
        },
        { name: i.id + ".imageAssetImageIDSelector" },
      ),
      g = e(
        [r("AdsShutterstockImageByIDStore")],
        function (t) {
          if (t instanceof o("AdsImageIDClasses").AdsExternalImageID) {
            var e = t.getUrl();
            if (o("ShutterstockImageUtils").isStockImageURL(e)) {
              var n = o("ShutterstockImageUtils").urlToID(e);
              return r("AdsShutterstockImageByIDStore").get(n);
            }
          }
          return null;
        },
        { name: i.id + ".shutterstockImageSelector" },
      ),
      h = e(
        [(u = r("AdsImageInfoStore"))],
        function (t) {
          return r("AdsImageInfoStore").getFullSize(t);
        },
        { name: i.id + ".fullSizeImageSelector" },
      ),
      y = e(
        [u],
        function (t) {
          return r("AdsImageInfoStore").getName(t);
        },
        { name: i.id + ".imageNameSelector" },
      ),
      C = e(
        [u],
        function (t) {
          return r("AdsImageInfoStore").getThumbnail(t);
        },
        { name: i.id + ".thumbnailSelector" },
      ),
      b = e(
        [u],
        function (t) {
          return r("AdsImageInfoStore").getThumbnailURL(t);
        },
        { name: i.id + ".thumbnailURLSelector" },
      ),
      v = e(
        [d],
        function (t) {
          if (t instanceof o("AdsImageIDClasses").AdsExternalImageID) {
            var e = t.getUrl();
            if (!o("ShutterstockImageUtils").isStockImageURL(e))
              return d.getState().get(e);
          }
          return null;
        },
        { name: i.id + ".imageDimensionsSelector" },
      ),
      S = (c = r("adsCreateMapSelector"))(
        f,
        g,
        i.id + ".shutterstockImageMapSelector",
      ),
      R = c(f, h, i.id + ".fullSizeImageMapSelector"),
      L = c(f, C, i.id + ".thumbnailMapSelector"),
      E = c(f, b, i.id + ".thumbnailURLMapSelector"),
      k = c(f, y, i.id + ".imageNameMapSelector");
    function I(e) {
      return !!e && (e.isLoading() || e.isEmpty());
    }
    var T = e(
        [].concat(S.getStores(), [d]),
        function (t) {
          var e = S(t);
          if (e.some(I))
            return r("LoadObject").loading({ creatorModuleID: i.id });
          var n = r("immutable").Map().asMutable();
          if (t.assetImageIDs)
            for (var o of t.assetImageIDs.values()) {
              var a = e.get(o);
              a
                ? n.set(
                    o,
                    d.getState().get(a.getValueEnforcing().get("preview_url")),
                  )
                : n.set(o, null);
            }
          return r("LoadObject").withValue(n.asImmutable(), {
            creatorModuleID: i.id,
          });
        },
        { name: i.id + ".shutterstockImageDimensionsMapSelector" },
      ),
      D = r("adsCreateSelector")(
        [_, R, k, S, T, E, L],
        function (t, n, a, l, u, c, d) {
          if (t == null || t.isEmpty())
            return r("LoadObject").withValue(null, { creatorModuleID: i.id });
          if (u.isLoading())
            return r("LoadObject").loading(
              r("LoadObject").forwardMetadata(u, i.id),
            );
          var e = u.getValueEnforcing();
          if (
            n.some(function (e) {
              return e.isLoading();
            }) ||
            a.some(function (e) {
              return e.isLoading();
            }) ||
            c.some(function (e) {
              return e.isLoading();
            }) ||
            l.some(I) ||
            e.some(I)
          )
            return r("LoadObject").loading({ creatorModuleID: i.id });
          var _ = t.map(function (t) {
            if (
              t instanceof o("AdsImageIDClasses").AdsAccountImageID ||
              t instanceof o("AdsImageIDClasses").AdsBusinessImageID
            ) {
              var r = c.get(t),
                i = t.getHash(),
                u = n.get(t),
                _ = a.get(t),
                f = d.get(t);
              if (r == null || u == null || _ == null) return null;
              var g = r.map(function (e) {
                var t;
                return (
                  e.url || ((t = e.displayImage) == null ? void 0 : t.url) || e
                );
              });
              return p(i, u, _, g, f);
            } else if (t instanceof o("AdsImageIDClasses").AdsExternalImageID) {
              var h = t.getUrl(),
                y = n.get(t),
                C = null;
              if (o("ShutterstockImageUtils").isStockImageURL(h)) {
                var b = l.get(t);
                b || s(0, 3113);
                var v = b.getValueEnforcing();
                ((h = v.get("preview_url")), (y = e.get(t)), (C = v.get("id")));
              }
              return (y != null || s(0, 3114), m(h, y, C));
            } else return null;
          });
          return r("LoadObject").withValue(
            o("AdsAssetSelectorsUtils").compactMap(_),
            { creatorModuleID: i.id },
          );
        },
        { name: i.id + ".imageAssetsSelector" },
      ),
      x = o("AdsUEditorSelectors").adgroup.bulkBySemanticField(
        r("AdsAdgroupSemanticFields").imageHash.get,
      );
    ((l.getAssetForExternalImage = m),
      (l.getAssetForAccountImage = p),
      (l.fullSizeImageSelector = h),
      (l.imageNameSelector = y),
      (l.thumbnailURLSelector = b),
      (l.imageDimensionsSelector = v),
      (l.imageAssetsSelector = D),
      (l.assetFeedBulkImageHashSelector = x));
  },
  98,
);
