__d(
  "WAWebStickersFavoriteSyncAction",
  [
    "WABase64",
    "WALogger",
    "WALongInt",
    "WAWebFavoriteStickerCollection",
    "WAWebMiscGatingUtils",
    "WAWebProtobufsServerSync.pb",
    "WAWebSoundStickerUtils",
    "WAWebStickerModel",
    "WAWebSyncdAction",
    "WAWebSyncdActionUtils",
    "WAWebSyncdConst",
    "WAWebSyncdIndexUtils",
    "WAWebUserUtils",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 32,
      p = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), a = 0; a < n; a++)
            r[a] = arguments[a];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.collectionName = o("WAWebSyncdConst").CollectionName.RegularLow),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getVersion = function () {
            return 7;
          }),
          (a.getAction = function () {
            return o("WAWebSyncdConst").Actions.FavoriteSticker;
          }),
          (a.applyMutations = async function (n) {
            var t = this,
              a = 0,
              i = 0,
              l = 0,
              d = 0,
              m = r("justknobx")._("9233"),
              p = await Promise.all(
                n.map(async function (e) {
                  try {
                    if (e.operation !== "set")
                      return (
                        a++,
                        {
                          actionState:
                            o("WAWebSyncdConst").SyncActionState.Unsupported,
                        }
                      );
                    var n = e.indexParts,
                      r = e.timestamp,
                      s = e.value,
                      u = n[1];
                    if (!u) return t.malformedActionIndex();
                    var c = s.stickerAction;
                    if (c == null)
                      return (
                        i++,
                        o("WAWebSyncdIndexUtils").malformedActionValue(
                          t.collectionName,
                        )
                      );
                    var p = c.audio,
                      _ = c.deviceIdHint,
                      g = c.directPath,
                      h = c.fileEncSha256,
                      y = c.height,
                      C = c.isFavorite,
                      b = c.mediaKey,
                      v = c.mimetype,
                      S = c.width;
                    if (C == null)
                      return (
                        i++,
                        o("WAWebSyncdIndexUtils").malformedActionValue(
                          t.collectionName,
                        )
                      );
                    if (!o("WAWebMiscGatingUtils").isFavoriteStickersEnabled())
                      return (
                        l++,
                        {
                          actionState:
                            o("WAWebSyncdConst").SyncActionState.Orphan,
                          orphanModel: {
                            modelId: u,
                            modelType:
                              o("WAWebSyncdConst").SyncModelType
                                .FavoriteSticker,
                          },
                        }
                      );
                    if (C) {
                      var R = m ? f(p) : void 0;
                      if (
                        o(
                          "WAWebFavoriteStickerCollection",
                        ).FavoriteStickerCollection.get(u)
                      )
                        return (
                          R != null &&
                            o(
                              "WAWebFavoriteStickerCollection",
                            ).FavoriteStickerCollection.updateFavoriteStickerAudio(
                              u,
                              R,
                            ),
                          d++,
                          {
                            actionState:
                              o("WAWebSyncdConst").SyncActionState.Success,
                          }
                        );
                      var L = new (o("WAWebStickerModel").StickerModel)({
                        id: u,
                        directPath: g,
                        filehash: u,
                        encFilehash: h ? o("WABase64").encodeB64(h) : "",
                        mediaKey: b != null ? o("WABase64").encodeB64(b) : "",
                        mediaKeyTimestamp: r,
                        width: S,
                        height: y,
                        mimetype: v,
                        stickerAudio: R,
                      });
                      await o(
                        "WAWebFavoriteStickerCollection",
                      ).FavoriteStickerCollection.addOrUpdateStickers(
                        [L],
                        r,
                        _,
                      );
                    } else {
                      var E = o(
                        "WAWebFavoriteStickerCollection",
                      ).FavoriteStickerCollection.get(u);
                      if (!E)
                        return {
                          actionState:
                            o("WAWebSyncdConst").SyncActionState.Success,
                        };
                      o(
                        "WAWebFavoriteStickerCollection",
                      ).FavoriteStickerCollection.removeAndSave(u);
                    }
                    return {
                      actionState: o("WAWebSyncdConst").SyncActionState.Success,
                    };
                  } catch (e) {
                    return {
                      actionState: o("WAWebSyncdConst").SyncActionState.Failed,
                    };
                  }
                }),
              );
            return (
              a > 0 &&
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "syncd: favorite sticker sync: ",
                      " operations not supported",
                    ])),
                  a,
                ),
              i > 0 &&
                o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "syncd: favorite sticker sync: ",
                      " malformed mutations",
                    ])),
                  i,
                ),
              l > 0 &&
                o("WALogger").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[syncd] fav sticker: ",
                      " ops unsupported, orphaned",
                    ])),
                  l,
                ),
              d > 0 &&
                o("WALogger").LOG(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "[syncd] fav sticker: skipped ",
                      " already added",
                    ])),
                  d,
                ),
              p
            );
          }),
          (a.generateFavoriteSyncMutation = function (t, n, a) {
            var e,
              i,
              l,
              s = n
                ? (e = o(
                    "WAWebFavoriteStickerCollection",
                  ).FavoriteStickerCollection.get(t.filehash)) == null
                  ? void 0
                  : e.sticker.stickerAudio
                : null,
              u = o("WAWebFavoriteStickerCollection").mergeFavoriteStickerAudio(
                t.stickerAudio,
                s,
              ),
              c =
                r("justknobx")._("9233") &&
                u != null &&
                o("WAWebSoundStickerUtils").isCompleteStickerAudio(u)
                  ? _(u)
                  : void 0,
              d = {
                stickerAction: babelHelpers.extends(
                  {
                    fileEncSha256: o("WABase64").decodeB64(
                      (i = t.encFilehash) != null ? i : "",
                    ),
                    mediaKey: o("WABase64").decodeB64(
                      (l = t.mediaKey) != null ? l : "",
                    ),
                    mimetype: t.mimetype,
                    height: t.height,
                    width: t.width,
                    directPath: t.directPath != null ? t.directPath : void 0,
                    isFavorite: n,
                    deviceIdHint: r("nullthrows")(
                      o("WAWebUserUtils").getMaybeMeDeviceId(),
                      "self device ID",
                    ),
                  },
                  c != null ? { audio: c } : {},
                ),
              };
            return o("WAWebSyncdActionUtils").buildPendingMutation({
              collection: this.collectionName,
              indexArgs: [t.filehash],
              operation: o("WAWebProtobufsServerSync.pb")
                .SyncdMutation$SyncdOperation.SET,
              version: this.getVersion(),
              value: d,
              timestamp: a,
              action: this.getAction(),
            });
          }),
          n
        );
      })(o("WAWebSyncdAction").AccountSyncdActionBase);
    function _(e) {
      var t, n, r, a, i;
      if (e != null)
        return {
          url: (t = e.deprecatedMms3Url) != null ? t : void 0,
          mimetype: (n = e.mimetype) != null ? n : void 0,
          fileSha256:
            e.filehash != null ? o("WABase64").decodeB64(e.filehash) : void 0,
          fileLength: e.size,
          seconds: (r = e.duration) != null ? r : void 0,
          mediaKey:
            e.mediaKey != null ? o("WABase64").decodeB64(e.mediaKey) : void 0,
          fileEncSha256:
            e.encFilehash != null
              ? o("WABase64").decodeB64(e.encFilehash)
              : void 0,
          directPath: (a = e.directPath) != null ? a : void 0,
          mediaKeyTimestamp: (i = e.mediaKeyTimestamp) != null ? i : void 0,
        };
    }
    function f(e) {
      var t, n, r, a;
      if (e != null) {
        var i = h(e.mediaKey),
          l = h(e.directPath) || h(e.url);
        if (
          (!i && !l) ||
          y(e.mediaKey) ||
          y(e.fileSha256) ||
          y(e.fileEncSha256)
        ) {
          g();
          return;
        }
        var s, u;
        try {
          var c;
          ((s =
            (c = o("WALongInt").maybeNumberOrThrowIfTooLarge(e.fileLength)) !=
            null
              ? c
              : 0),
            (u = o("WALongInt").maybeNumberOrThrowIfTooLarge(
              e.mediaKeyTimestamp,
            )));
        } catch (e) {
          g();
          return;
        }
        var d = {
          deprecatedMms3Url: (t = e.url) != null ? t : null,
          mimetype: (n = e.mimetype) != null ? n : null,
          filehash:
            e.fileSha256 != null ? o("WABase64").encodeB64(e.fileSha256) : null,
          size: s,
          duration: (r = e.seconds) != null ? r : null,
          mediaKey:
            e.mediaKey != null ? o("WABase64").encodeB64(e.mediaKey) : null,
          encFilehash:
            e.fileEncSha256 != null
              ? o("WABase64").encodeB64(e.fileEncSha256)
              : null,
          directPath: (a = e.directPath) != null ? a : null,
          mediaKeyTimestamp: u != null ? u : null,
        };
        if (!o("WAWebSoundStickerUtils").isCompleteStickerAudio(d)) {
          g();
          return;
        }
        return d;
      }
    }
    function g() {
      o("WALogger")
        .WARN(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[syncd] favorite sticker audio invalid",
            ])),
        )
        .sendLogs("favorite-sticker-audio-invalid", { sampling: 0.01 });
    }
    function h(e) {
      return e == null
        ? !1
        : typeof e == "string"
          ? e.length > 0
          : e.byteLength > 0;
    }
    function y(e) {
      return h(e) && (e == null ? void 0 : e.byteLength) !== m;
    }
    var C = new p();
    l.default = C;
  },
  98,
);
