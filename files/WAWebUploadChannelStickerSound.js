__d(
  "WAWebUploadChannelStickerSound",
  [
    "WAMediaCalculateFilehash",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaMmsV4Upload",
    "WAWebMediaObject",
    "WAWebMmsMediaTypes",
    "WAWebSoundStickerAudioPlayer",
    "WAWebSoundStickerUtils",
    "WAWebWamEnumUploadOriginType",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      if (
        !o("WAWebSoundStickerUtils").isChannelStickerAudio(e) &&
        !o("WAWebSoundStickerUtils").isCompleteStickerAudio(e)
      )
        throw r("err")("sticker audio is not downloadable");
      var t = await o(
        "WAWebSoundStickerAudioPlayer",
      ).getSavedSoundStickerClipForUpload(e);
      o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
        t.filehash,
        t.blob,
      );
      var n = new (o("WAWebMediaObject").MediaObject)();
      n.consolidate({ filehash: t.filehash });
      var a = await o("WAWebMediaMmsV4Upload").uploadUnencryptedMedia({
          calculateToken: o("WAMediaCalculateFilehash").getRandomFilehash,
          mimetype: t.mimetype,
          mediaObject: n,
          mediaType: o("WAWebMmsMediaTypes").MEDIA_TYPES.NEWSLETTER_AUDIO,
          forwardedFromWeb: !1,
          uploadOrigin: o("WAWebWamEnumUploadOriginType").UPLOAD_ORIGIN_TYPE
            .CHANNEL,
          fileOrigin: null,
          isViewOnce: !1,
        }),
        i = a.kind,
        l = a.mediaEntry;
      if (
        i !== o("WAWebMediaMmsV4Upload").UploadMediaResultKind.SUCCESS ||
        l == null ||
        l.handle == null ||
        l.handle === ""
      )
        throw r("err")("upload ended " + i);
      return {
        mediaHandle: l.handle,
        stickerAudio: {
          directPath: l.directPath,
          deprecatedMms3Url: null,
          mediaKey: null,
          mediaKeyTimestamp: null,
          filehash: t.filehash,
          encFilehash: null,
          size: t.blob.size,
          mimetype: t.mimetype,
          duration: Math.ceil(t.durationMs / 1e3),
        },
      };
    }
    l.uploadChannelStickerSound = e;
  },
  98,
);
