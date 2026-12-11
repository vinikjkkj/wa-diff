__d(
  "WAWebUploadChannelFavoriteSoundLoadable",
  [
    "JSResourceForInteraction",
    "WAWebFavoriteStickerCollection",
    "WAWebLazyLoadedRetriable",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("WAWebLazyLoadedRetriable")(function () {
      return r("JSResourceForInteraction")("WAWebUploadChannelFavoriteSound")
        .__setRef("WAWebUploadChannelFavoriteSoundLoadable")
        .load();
    }, "UploadChannelFavoriteSound");
    async function s(t, n, r) {
      var a = o("WAWebFavoriteStickerCollection").FavoriteStickerCollection.get(
        n.filehash,
      );
      if (a != null) {
        var i = await e();
        await i.uploadChannelFavoriteSound(t, n, r, a);
      }
    }
    l.uploadChannelFavoriteSound = s;
  },
  98,
);
