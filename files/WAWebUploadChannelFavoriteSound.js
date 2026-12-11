__d(
  "WAWebUploadChannelFavoriteSound",
  [
    "WAWebFavoriteStickerCollection",
    "WAWebFavoriteStickerJob",
    "WAWebSoundStickerAudioPlayer",
    "WAWebSoundStickerUtils",
    "WAWebStickerModel",
    "WAWebUploadImportedStickerSound",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n, r) {
      var a = r.sticker.stickerAudio;
      if (
        !(a != null && o("WAWebSoundStickerUtils").isCompleteStickerAudio(a))
      ) {
        var i = t.filehash,
          l = await o(
            "WAWebSoundStickerAudioPlayer",
          ).getSoundStickerClipForUpload(e),
          s = new (o("WAWebStickerModel").StickerModel)(
            babelHelpers.extends({}, t.toDbData(), {
              stickerAudio: await o(
                "WAWebUploadImportedStickerSound",
              ).uploadStickerSound(l),
            }),
          );
        if (
          o("WAWebFavoriteStickerCollection").FavoriteStickerCollection.get(
            i,
          ) !== r
        ) {
          s.delete();
          return;
        }
        try {
          await o("WAWebFavoriteStickerJob").sendFavoriteStickerMutation(
            [s],
            !0,
            n,
            r,
          );
        } finally {
          s.delete();
        }
      }
    }
    l.uploadChannelFavoriteSound = e;
  },
  98,
);
