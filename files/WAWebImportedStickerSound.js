__d(
  "WAWebImportedStickerSound",
  ["WAWebSoundStickerGating", "WAWebSoundStickerUtils"],
  function (t, n, r, o, a, i, l) {
    var e = new WeakMap(),
      s = new WeakMap();
    function u(t, n, r, o) {
      t.stickerAudio != null ||
        e.has(t) ||
        e.set(t, { clip: n, isEnabled: r, waveform: o });
    }
    function c(e, t) {
      s.set(e, t);
    }
    function d(t) {
      var n,
        r,
        a =
          (n = (r = e.get(t)) == null ? void 0 : r.isEnabled) != null
            ? n
            : s.get(t);
      return (
        a != null &&
        o("WAWebSoundStickerGating").isSoundStickerConsumptionEnabled() &&
        a()
      );
    }
    function m(t, n) {
      var r = e.get(t);
      return (
        r != null &&
        o("WAWebSoundStickerUtils").canCarryStickerAudio(n) &&
        o("WAWebSoundStickerGating").isSoundStickerConsumptionEnabled() &&
        r.isEnabled()
      );
    }
    function p(t) {
      var n;
      return (n = e.get(t)) == null ? void 0 : n.clip;
    }
    function _(t) {
      var n = e.get(t);
      return n != null &&
        o("WAWebSoundStickerGating").isSoundStickerConsumptionEnabled() &&
        n.isEnabled()
        ? n.clip
        : null;
    }
    function f(t) {
      var n;
      return (n = e.get(t)) == null ? void 0 : n.waveform;
    }
    ((l.attachImportedStickerSound = u),
      (l.noteListedStickerSound = c),
      (l.requiresStickerSound = d),
      (l.hasSendableImportedStickerSound = m),
      (l.getImportedStickerSoundClip = p),
      (l.getPlayableImportedStickerSoundClip = _),
      (l.getImportedStickerSoundWaveform = f));
  },
  98,
);
