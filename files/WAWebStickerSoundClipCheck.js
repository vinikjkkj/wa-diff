__d(
  "WAWebStickerSoundClipCheck",
  [
    "WALogger",
    "WAMediaCalculateFilehash",
    "WAWebGetWebpMetadata",
    "WAWebSoundStickerAudioValidation",
    "WAWebSoundStickerUtils",
    "WAWebStickerSoundDuration",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 64,
      u = { addPoint: function () {}, addAnnotations: function () {} };
    async function c(e, t) {
      var n = m(e);
      if (n != null) return p(n);
      if (
        (await o("WAMediaCalculateFilehash").calculateFilehash(e.bytes)) !==
        e.filehash
      )
        return p("sha256");
      var a;
      try {
        a = await o("WAWebSoundStickerAudioValidation").checkSoundStickerAudio({
          input: e.bytes.slice().buffer,
          mimetype: e.mimetype,
          downloadQpl: u,
        });
      } catch (e) {
        return p("audio-check", r("getErrorSafe")(e).message);
      }
      var i = o("WAWebStickerSoundDuration").readStickerSoundDurationMs(
        new Uint8Array(a.audio),
        a.mimetype,
      );
      return i == null ||
        i <= 0 ||
        i >
          (t != null
            ? t
            : o("WAWebSoundStickerUtils").getMaxStickerSoundDurationMs())
        ? p("duration")
        : {
            blob: new Blob([a.audio], { type: a.mimetype }),
            filehash: e.filehash,
            mimetype: a.mimetype,
            durationMs: i,
          };
    }
    function d(e) {
      var t = o("WAWebGetWebpMetadata").getRawWebpMetadata(e),
        n = t != null && typeof t == "object" ? t["sound-sha256"] : null;
      return typeof n == "string" && n.length <= s ? n : null;
    }
    function m(e) {
      return e.bytes.byteLength >
        o("WAWebSoundStickerUtils").MAX_STICKER_AUDIO_BYTES
        ? "size"
        : o("WAWebSoundStickerUtils").isSoundStickerAudioMimetype(e.mimetype)
          ? null
          : "mimetype";
    }
    function p(t, n) {
      return (
        n === void 0 && (n = ""),
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[sound-sticker] dropping imported sound: ",
                " ",
                "",
              ])),
            t,
            n,
          )
          .sendLogs("sound-sticker-imported-sound-dropped", { sampling: 0.01 }),
        null
      );
    }
    ((l.checkStickerSoundClip = c), (l.getStickerSoundSha256 = d));
  },
  98,
);
