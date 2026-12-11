__d(
  "WAWebPreviewImportedStickerSound",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebImportedStickerSound",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebSoundStickerAudioPlayer",
      ).__setRef("WAWebPreviewImportedStickerSound");
    function u(e) {
      return "sticker-preview:" + e.id;
    }
    function c() {
      return s.load().then(r("WAWebNoop"), function (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[sound-sticker] preview player unavailable: ",
                "",
              ])),
            r("getErrorSafe")(t).message,
          )
          .sendLogs("sound-sticker-preview-player-load-failed", {
            sampling: 0.01,
          });
      });
    }
    function d(e) {
      var t = o("WAWebImportedStickerSound").getImportedStickerSoundClip(e);
      if (
        !(t == null || !o("WAWebImportedStickerSound").requiresStickerSound(e))
      ) {
        var n = s.getModuleIfRequired();
        n != null &&
          n.toggleSoundStickerClip(u(e), t, {
            onStart: r("WAWebNoop"),
            onUnavailable: r("WAWebNoop"),
          });
      }
    }
    function m(e) {
      var t,
        n = u(e);
      (t = s.getModuleIfRequired()) == null || t.stopSoundStickerIfPlaying(n);
    }
    ((l.getImportedStickerSoundPreviewKey = u),
      (l.prepareImportedStickerSoundPreview = c),
      (l.previewImportedStickerSound = d),
      (l.stopImportedStickerSoundPreview = m));
  },
  98,
);
