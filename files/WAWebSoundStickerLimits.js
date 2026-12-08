__d(
  "WAWebSoundStickerLimits",
  ["WAWebSoundStickerUtils"],
  function (t, n, r, o, a, i, l) {
    var e = 26,
      s = 15e3;
    function u() {
      return {
        maxDurationMs: o(
          "WAWebSoundStickerUtils",
        ).getMaxStickerSoundDurationMs(),
        timeoutMs: s,
      };
    }
    function c(t) {
      var n =
        t > 0
          ? Math.min(t, o("WAWebSoundStickerUtils").MAX_STICKER_AUDIO_BYTES)
          : o("WAWebSoundStickerUtils").MAX_STICKER_AUDIO_BYTES;
      return n + e;
    }
    ((l.getSoundStickerFallbackDecodeOptions = u),
      (l.getStickerAudioDownloadMaxBytes = c));
  },
  98,
);
