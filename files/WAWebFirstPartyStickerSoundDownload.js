__d(
  "WAWebFirstPartyStickerSoundDownload",
  [
    "WALogger",
    "WAWebDownloadManager",
    "WAWebMmsMediaTypes",
    "WAWebSoundStickerLimits",
    "WAWebSoundStickerUtils",
    "WAWebStartMediaDownloadQpl",
    "WAWebStickerSoundClipCheck",
    "WAWebWamEnumDownloadOriginType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 2e5,
      u = 3e4;
    async function c(e, t) {
      if (
        e.size > s ||
        !o("WAWebSoundStickerUtils").isSoundStickerAudioMimetype(e.mimetype)
      )
        return d("declared");
      var n = o("WAWebStartMediaDownloadQpl").startMediaDownloadQpl({
          entryPoint: "DownloadSoundStickerAudio",
        }),
        a;
      try {
        a = await o(
          "WAWebDownloadManager",
        ).downloadManager.downloadAndMaybeDecrypt({
          directPath: e.directPath,
          encFilehash: e.encFilehash,
          filehash: e.filehash,
          mediaKey: e.mediaKey,
          mediaKeyTimestamp: 0,
          mimetype: e.mimetype,
          isMimetypeAllowed: o("WAWebSoundStickerUtils")
            .isSoundStickerAudioMimetype,
          maxBytes: o(
            "WAWebSoundStickerLimits",
          ).getStickerAudioDownloadMaxBytes(e.size),
          signal: t,
          type: o("WAWebMmsMediaTypes").MEDIA_TYPES.AUDIO,
          userDownloadAttemptCount: 0,
          downloadQpl: n,
          downloadOrigin: o("WAWebWamEnumDownloadOriginType")
            .DOWNLOAD_ORIGIN_TYPE.STICKER_PICKER,
        });
      } catch (e) {
        throw (
          n.endFailWithError("download_failed", r("getErrorSafe")(e).message),
          e
        );
      }
      var i =
        a.byteLength > s
          ? d("size")
          : await o("WAWebStickerSoundClipCheck").checkStickerSoundClip(
              {
                bytes: new Uint8Array(a),
                filehash: e.filehash,
                mimetype: e.mimetype,
              },
              u,
            );
      return i == null
        ? (n.endFail("invalid_sticker_audio"), null)
        : t.aborted
          ? (n.endFail("aborted"), null)
          : (n.endSuccess(), i);
    }
    function d(t, n) {
      return (
        n === void 0 && (n = ""),
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[sound-sticker] dropping first-party sound: ",
                " ",
                "",
              ])),
            t,
            n,
          )
          .sendLogs("sound-sticker-first-party-sound-dropped", {
            sampling: 0.01,
          }),
        null
      );
    }
    ((l.MAX_FIRST_PARTY_STICKER_SOUND_BYTES = s),
      (l.MAX_FIRST_PARTY_STICKER_SOUND_DURATION_MS = u),
      (l.downloadFirstPartyStickerSound = c));
  },
  98,
);
