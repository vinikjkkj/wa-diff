__d(
  "WAWebSoundStickerUtils",
  [
    "WABase64",
    "WAWebABProps",
    "WAWebForwardedBotMessageUtils",
    "WAWebMsgType",
    "WAWebSoundStickerGating",
    "WAWebStickerSoundLink",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e6,
      s = 3e4,
      u = 1e3,
      c = 6e4,
      d = 32,
      m = new Set([
        "audio/ogg; codecs=opus",
        "audio/mp4",
        "audio/m4a",
        "audio/x-m4a",
      ]);
    function p(e) {
      return (
        e != null &&
        e.type === o("WAWebMsgType").MSG_TYPE.STICKER &&
        e.stickerAudio != null
      );
    }
    function _(e) {
      return e != null && m.has(e.toLowerCase());
    }
    function f(e) {
      return e != null &&
        o("WAWebForwardedBotMessageUtils").isMaskedForwardedBotCopy(e)
        ? !1
        : !p(e) ||
            (o("WAWebSoundStickerGating").isSoundStickerConsumptionEnabled() &&
              o("WAWebStickerSoundLink").isStickerSoundLinked(e));
    }
    function g(e, t) {
      if (
        !(
          e == null ||
          !y(t) ||
          !C(e) ||
          !o("WAWebSoundStickerGating").isSoundStickerConsumptionEnabled()
        )
      )
        return e;
    }
    function h(e, t) {
      return g(e, t) != null;
    }
    function y(e) {
      return (
        e != null &&
        !r("WAWebWid").isNewsletter(e) &&
        !r("WAWebWid").isStatus(e) &&
        !e.isBot() &&
        !e.isHosted()
      );
    }
    function C(e) {
      var t = e.deprecatedMms3Url,
        n = e.directPath,
        r = e.mediaKey,
        a = e.mimetype,
        i = e.size;
      return (
        r != null &&
        o("WABase64").decodeB64(r).byteLength === d &&
        (n != null || t != null) &&
        i > 0 &&
        _(a)
      );
    }
    function b(e) {
      var t = e == null ? void 0 : e.stickerAudio;
      return (t == null ? void 0 : t.filehash) == null ||
        !_(t.mimetype) ||
        !o("WAWebStickerSoundLink").isStickerSoundLinked(e)
        ? !1
        : (e == null ? void 0 : e.id.remote.isNewsletter()) === !0 ||
            (t.mediaKey != null && t.encFilehash != null);
    }
    function v() {
      return S(
        o("WAWebABProps").getABPropConfigValue(
          "sound_sticker_max_sound_duration_ms",
        ),
      );
    }
    function S(e) {
      return e == null || Number.isNaN(e) || e <= 0
        ? s
        : Math.min(Math.max(e, u), c);
    }
    ((l.MAX_STICKER_AUDIO_BYTES = e),
      (l.isSoundStickerMsg = p),
      (l.isSoundStickerAudioMimetype = _),
      (l.canFavoriteStickerMsg = f),
      (l.getSendableStickerAudio = g),
      (l.canSendStickerAudio = h),
      (l.canCarryStickerAudio = y),
      (l.isCompleteStickerAudio = C),
      (l.isSoundStickerPlayable = b),
      (l.getMaxStickerSoundDurationMs = v),
      (l.clampMaxStickerSoundDurationMs = S));
  },
  98,
);
