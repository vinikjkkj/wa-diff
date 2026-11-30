__d(
  "AdsPreviewRenderSpecMediaSelectors",
  [
    "AdPreviewRenderSpecExistingPostSelectors",
    "AdsEditorMPAConstants",
    "AdsImageIDClasses",
    "AdsImageStore",
    "AdsLoadState_LEGACY",
    "AdsLocalVideoSelectors",
    "AdsPreviewRenderSpecBaseSelectors",
    "AdsPreviewRenderSpecStaticSelectors",
    "AdsPreviewWebsiteUrlImageScrapperProvider",
    "AdsRenderSpecCombiners",
    "AdsVideoStore",
    "ShutterstockImageUtils",
    "ads-lib-urllib",
    "adsCreateSelector",
    "adsCreateStoreThunkSelector",
    "adsCreateStructuredSelector",
    "adsStockImageSourceImageDataStoreSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = (u = r("adsCreateSelector"))(
        [
          (e = o("AdsPreviewRenderSpecStaticSelectors")).selectImageHash,
          e.selectVideoThumbnailHash,
        ],
        (s = o("AdsRenderSpecCombiners")).notEmptyCombiner,
        { name: i.id + ".selectMainImageHash" },
      ),
      d = r("adsCreateStoreThunkSelector")(
        r("AdsImageStore"),
        r("AdsImageStore").getOneFor.bind(r("AdsImageStore")),
      ),
      m = u([c, d], s.getImageFromHashCombiner, {
        name: i.id + ".selectUrlFromHash",
      }),
      p = u(
        [e.selectImageUrl],
        function (t) {
          return t != null && o("ShutterstockImageUtils").isStockImageURL(t)
            ? o("AdsImageIDClasses").AdsImageID.fromShutterstockURL(t)
            : null;
        },
        { name: i.id + ".selectShutterstockImageID" },
      ),
      _ = u(
        [r("adsStockImageSourceImageDataStoreSelector"), p],
        function (t, n) {
          return n ? t(n) : null;
        },
        { name: i.id + ".selectShutterstockImageUrlLoadObject" },
      ),
      f = u(
        [_],
        function (t) {
          if (t != null && t.isDone() && t.hasValue()) {
            var e, n;
            return (e = (n = t.value) == null ? void 0 : n.fullSizeURL) != null
              ? e
              : null;
          }
          return null;
        },
        { name: i.id + ".selectShutterstockImageUrl" },
      ),
      g = u(
        [
          o("AdsPreviewRenderSpecBaseSelectors").selectIsDCO,
          e.selectImageHash,
          e.selectImageUrl,
        ],
        function (t, n, r) {
          return t && (n != null || r != null);
        },
        { name: i.id + ".selectHasDCOImage" },
      ),
      h = u(
        [e.selectVideoId, r("AdsVideoStore").getSelector, g],
        function (t, n, a) {
          var e;
          if (
            a ||
            t == null ||
            t === "" ||
            t ===
              o("AdsEditorMPAConstants").AdsEditorMPAConstants
                .MPA_PLACEHOLDER_VIDEO_ID
          )
            return null;
          var i = n(t);
          return i.loadState === r("AdsLoadState_LEGACY").LOADED
            ? (e = i.download_hd_url) != null
              ? e
              : i.download_sd_url
            : null;
        },
        { name: i.id + ".selectVideoURL" },
      ),
      y = u(
        [o("AdsLocalVideoSelectors").selectLocalVideoURL, h],
        s.notEmptyCombiner,
        { name: i.id + ".selectFinalVideoURL" },
      ),
      C = u(
        [
          e.selectLinkUrl,
          o("AdsPreviewRenderSpecBaseSelectors").selectHasScrappedImage,
          r("AdsPreviewWebsiteUrlImageScrapperProvider").toFluxSelector(),
        ],
        function (t, n, o) {
          if (n && t != null && r("ads-lib-urllib").isUrl(t)) return o.get(t);
        },
        { name: i.id + ".selectUrlScraperLoadObject" },
      ),
      b = u(
        [C],
        function (t) {
          var e = t == null ? void 0 : t.getValue();
          return e == null ? void 0 : e.url;
        },
        { name: i.id + ".selectScrappedImageUrl" },
      ),
      v = u(
        [
          o("AdsLocalVideoSelectors").selectLocalVideoThumbnailURL,
          f,
          e.selectImageUrl,
          m,
          e.videoThumbnailURL,
          o("AdPreviewRenderSpecExistingPostSelectors")
            .selectExistingPostImageUrl,
          b,
        ],
        s.notEmptyCombiner,
        { name: i.id + ".selectFinalImageUrl" },
      ),
      S = r("adsCreateStructuredSelector")(
        {
          backgroundColor: e.selectBackgroundColor,
          imageURL: v,
          imageCrops: e.selectImageCrops,
          videoURL: y,
        },
        i.id + ".selectMedia",
      );
    ((l.imageStoreSelector = d), (l.selectMedia = S));
  },
  98,
);
