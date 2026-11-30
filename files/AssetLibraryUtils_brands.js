__d(
  "AssetLibraryUtils.brands",
  [
    "AdsImageSelectorV2Types",
    "AdsVideoSelectionHeaderTabTypes",
    "AssetLibraryBizCreativeContentItemsClasses",
    "BizSiteIdentifier.brands",
    "URI",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s() {
      var t = new (e || (e = r("URI")))(window.location.href).getPath();
      return t.split("audience/")[1]
        ? t.split("audience/")[1].split("/")[0]
        : null;
    }
    function u() {
      return !!(
        o("BizSiteIdentifier.brands").isBizSite() &&
        o("BizSiteIdentifier.brands").getBusinessID()
      );
    }
    function c() {
      return u() ? "/ads/manager/audiences/" : "";
    }
    function d() {
      return u() ? "/ads/manager/media/" : "";
    }
    function m(e) {
      return e.split("#")[1];
    }
    function p(e, t) {
      return e.toOrderedSet().map(function (e) {
        return new (o(
          "AssetLibraryBizCreativeContentItemsClasses",
        ).BusinessCreativeItem)(e.id, t, e);
      });
    }
    function _(e, t, n) {
      return e.toOrderedSet().map(function (e) {
        return n
          ? new (o(
              "AssetLibraryBizCreativeContentItemsClasses",
            ).BusinessCreativeCollectionItem)(e.id, t, e)
          : new (o(
              "AssetLibraryBizCreativeContentItemsClasses",
            ).BusinessCreativeFolderItem)(e.id, t, e);
      });
    }
    var f = r("immutable")
        .Set(Object.keys(o("AdsImageSelectorV2Types").AdsImageSource))
        .remove(o("AdsImageSelectorV2Types").AdsImageSource.BUSINESS_IMAGE),
      g = r("immutable")
        .Set(Object.keys(r("AdsVideoSelectionHeaderTabTypes")))
        .remove(r("AdsVideoSelectionHeaderTabTypes").BUSINESS);
    function h() {
      return window.location.pathname.startsWith("/asset_library");
    }
    ((l.getAdAccountIDFromAudiencePane = s),
      (l.getAudienceManagerURIPath = c),
      (l.getMediaLibraryURIPath = d),
      (l.getIDFromFolderToken = m),
      (l.buildBusinessCreativesSet = p),
      (l.buildBusinessCreativeFoldersSet = _),
      (l.DISABLED_BUSINESS_MOCKUP_IMAGE_SOURCES = f),
      (l.DISABLED_BUSINESS_MOCKUP_VIDEO_SOURCES = g),
      (l.isCurrentAppBusinessMediaLibrary = h));
  },
  98,
);
