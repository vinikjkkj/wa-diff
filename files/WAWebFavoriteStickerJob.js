__d(
  "WAWebFavoriteStickerJob",
  [
    "WAWebFavoriteStickerCollection",
    "WAWebProtobufSyncAction.pb",
    "WAWebStickersFavoriteSyncAction",
    "WAWebSyncdCoreApi",
    "WAWebSyncdDb",
    "decodeProtobuf",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, a) {
      var i = e.map(function (e) {
          return r(
            "WAWebStickersFavoriteSyncAction",
          ).generateFavoriteSyncMutation(e, t, n);
        }),
        l = !0;
      return o("WAWebSyncdCoreApi")
        .lockForSync(
          [],
          i,
          function () {
            return Promise.resolve();
          },
          "setStickersFavorite",
          a == null
            ? void 0
            : async function () {
                if (
                  o(
                    "WAWebFavoriteStickerCollection",
                  ).FavoriteStickerCollection.get(a.id) !== a
                )
                  return ((l = !1), !1);
                var e = await Promise.all(
                  i.map(function (e) {
                    return o("WAWebSyncdDb").getPendingMutationsRowsByIndex(
                      ["index"],
                      e.index,
                    );
                  }),
                );
                return o(
                  "WAWebFavoriteStickerCollection",
                ).FavoriteStickerCollection.get(a.id) !== a
                  ? ((l = !1), !1)
                  : ((l = !e.some(function (e) {
                      return e.some(function (e) {
                        var t;
                        return (
                          e.timestamp > n ||
                          (e.timestamp === n &&
                            ((t = o("decodeProtobuf").decodeProtobuf(
                              o("WAWebProtobufSyncAction.pb")
                                .SyncActionValueSpec,
                              e.binarySyncAction,
                            ).stickerAction) == null
                              ? void 0
                              : t.isFavorite) === !1)
                        );
                      });
                    })),
                    l);
              },
        )
        .then(function () {
          if (l) {
            if (t) {
              var r = e.filter(function (e) {
                var t = o(
                  "WAWebFavoriteStickerCollection",
                ).FavoriteStickerCollection.get(e.filehash);
                return a != null && t !== a
                  ? !1
                  : t == null
                    ? !0
                    : (e.stickerAudio != null &&
                        o(
                          "WAWebFavoriteStickerCollection",
                        ).FavoriteStickerCollection.updateFavoriteStickerAudio(
                          e.filehash,
                          e.stickerAudio,
                        ),
                      !1);
              });
              return o(
                "WAWebFavoriteStickerCollection",
              ).FavoriteStickerCollection.addOrUpdateStickers(r, n);
            }
            o(
              "WAWebFavoriteStickerCollection",
            ).FavoriteStickerCollection.removeAndSave(
              e.map(function (e) {
                return e.filehash;
              }),
            );
          }
        });
    }
    l.sendFavoriteStickerMutation = e;
  },
  98,
);
