__d(
  "WAWebStickerSoundLink",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t,
        n = e == null ? void 0 : e.stickerAudio;
      if (n != null) {
        var r =
          e == null || (t = e.mediaData) == null
            ? void 0
            : t.stickerSoundSha256;
        if (r !== void 0) return r == null || r === n.filehash ? n : void 0;
      }
    }
    function l(t) {
      return e(t) != null;
    }
    ((i.getLinkedStickerAudio = e), (i.isStickerSoundLinked = l));
  },
  66,
);
