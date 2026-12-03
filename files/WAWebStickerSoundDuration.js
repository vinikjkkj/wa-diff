__d(
  "WAWebStickerSoundDuration",
  ["WAWebMp4AudioDuration", "WAWebOggOpusDuration"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = new DataView(e.buffer, e.byteOffset, e.byteLength);
      return t === "audio/mp4"
        ? o("WAWebMp4AudioDuration").readMp4AudioDurationMs(n)
        : o("WAWebOggOpusDuration").readOggOpusDurationMs(n);
    }
    l.readStickerSoundDurationMs = e;
  },
  98,
);
