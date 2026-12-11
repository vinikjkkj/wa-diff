__d(
  "WAWebUploadImportedStickerSound",
  [
    "WALogger",
    "WAWebImportedStickerSound",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaStorage",
    "WAWebMmsMediaTypes",
    "WAWebSoundStickerUtils",
    "WAWebWamEnumUploadOriginType",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      var a = o("WAWebImportedStickerSound").getImportedStickerSoundClip(t);
      if (
        !(
          a == null ||
          u(t) ||
          !o("WAWebImportedStickerSound").hasSendableImportedStickerSound(t, n)
        )
      )
        try {
          t.set({ stickerAudio: await c(a) });
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sound-sticker] imported sound upload failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("sound-sticker-imported-upload-failed", {
              sampling: 0.01,
            });
        }
    }
    function u(e) {
      var t = e.stickerAudio;
      return t != null && o("WAWebSoundStickerUtils").isCompleteStickerAudio(t);
    }
    async function c(e) {
      o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
        e.filehash,
        e.blob,
      );
      var t = o("WAWebMediaStorage").getOrCreateMediaObject(e.filehash);
      t.consolidate({ filehash: e.filehash });
      var n = await o("WAWebMediaMmsV4Upload").uploadMedia({
          mimetype: e.mimetype,
          mediaObject: t,
          mediaType: o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO,
          forwardedFromWeb: !1,
          uploadOrigin: o("WAWebWamEnumUploadOriginType").UPLOAD_ORIGIN_TYPE
            .STICKER_WEB,
          fileOrigin: null,
          isViewOnce: !1,
        }),
        a = n.kind,
        i = n.mediaEntry;
      if (
        a !== o("WAWebMediaMmsV4Upload").UploadMediaResultKind.SUCCESS ||
        i == null
      )
        throw r("err")("upload ended " + a);
      return {
        directPath: i.directPath,
        deprecatedMms3Url: i.deprecatedMms3Url,
        mediaKey: i.mediaKey,
        mediaKeyTimestamp: i.mediaKeyTimestamp,
        filehash: e.filehash,
        encFilehash: i.encFilehash,
        size: e.blob.size,
        mimetype: e.mimetype,
        duration: Math.ceil(e.durationMs / 1e3),
      };
    }
    ((l.maybeUploadImportedStickerSound = s), (l.uploadStickerSound = c));
  },
  98,
);
