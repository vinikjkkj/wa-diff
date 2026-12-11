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
          !C(t) ||
          !b(e) ||
          !o("WAWebSoundStickerGating").isSoundStickerConsumptionEnabled()
        )
      )
        return e;
    }
    function h(e, t) {
      return e == null
        ? !1
        : t != null && r("WAWebWid").isNewsletter(t)
          ? (y(e) || b(e)) &&
            o("WAWebSoundStickerGating").isChannelSoundStickerSendingEnabled()
          : g(e, t) != null;
    }
    function y(e) {
      var t = e.deprecatedMms3Url,
        n = e.directPath,
        r = e.encFilehash,
        o = e.filehash,
        a = e.mediaKey,
        i = e.mimetype,
        l = e.size;
      return (
        a == null &&
        r == null &&
        o != null &&
        o !== "" &&
        (n != null || t != null) &&
        l > 0 &&
        _(i)
      );
    }
    function C(e) {
      return (
        e != null &&
        !r("WAWebWid").isNewsletter(e) &&
        !r("WAWebWid").isStatus(e) &&
        !e.isBot() &&
        !e.isHosted()
      );
    }
    function b(e) {
      var t = e.deprecatedMms3Url,
        n = e.directPath,
        r = e.encFilehash,
        a = e.filehash,
        i = e.mediaKey,
        l = e.mimetype,
        s = e.size;
      return (
        i != null &&
        o("WABase64").decodeB64(i).byteLength === d &&
        a != null &&
        a !== "" &&
        r != null &&
        r !== "" &&
        (n != null || t != null) &&
        s > 0 &&
        _(l)
      );
    }
    function v(e, t) {
      return t != null && b(t) && e != null && !b(e) ? t : e != null ? e : t;
    }
    function S(e) {
      return R(e, e == null ? void 0 : e.mediaData.stickerSoundSha256);
    }
    function R(e, t) {
      var n = e == null ? void 0 : e.stickerAudio;
      return (n == null ? void 0 : n.filehash) == null ||
        !_(n.mimetype) ||
        !o("WAWebStickerSoundLink").isStickerSoundLinked({
          stickerAudio: n,
          mediaData: { stickerSoundSha256: t },
        })
        ? !1
        : (e == null ? void 0 : e.id.remote.isNewsletter()) === !0 ||
            (n.mediaKey != null && n.encFilehash != null);
    }
    function L() {
      return E(
        o("WAWebABProps").getABPropConfigValue(
          "sound_sticker_max_sound_duration_ms",
        ),
      );
    }
    function E(e) {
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
      (l.isChannelStickerAudio = y),
      (l.canCarryStickerAudio = C),
      (l.isCompleteStickerAudio = b),
      (l.mergeStickerAudio = v),
      (l.isSoundStickerPlayable = S),
      (l.isSoundStickerPlayableWithMetadata = R),
      (l.getMaxStickerSoundDurationMs = L),
      (l.clampMaxStickerSoundDurationMs = E));
  },
  98,
);
