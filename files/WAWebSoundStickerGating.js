__d(
  "WAWebSoundStickerGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebABProps").getABPropConfigValue(
        "sound_stickers_consumption_enabled",
      );
    }
    function s() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue(
          "sound_stickers_creation_enabled",
        )
      );
    }
    function u() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue(
          "sound_stickers_audio_playing_enabled",
        )
      );
    }
    function c() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue(
          "sticker_pack_sound_sharing_enabled",
        )
      );
    }
    function d() {
      return (
        c() &&
        o("WAWebABProps").getABPropConfigValue(
          "sound_stickers_channels_send_enabled",
        )
      );
    }
    function m() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue(
          "sound_stickers_channels_send_enabled",
        )
      );
    }
    function p() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue(
          "first_party_sticker_sound_packs_enabled",
        )
      );
    }
    ((l.isSoundStickerConsumptionEnabled = e),
      (l.isSoundStickerCreationEnabled = s),
      (l.isSoundStickerPlaybackEnabled = u),
      (l.isStickerPackSoundEnabled = c),
      (l.isChannelStickerPackSoundEnabled = d),
      (l.isChannelSoundStickerSendingEnabled = m),
      (l.isFirstPartyStickerSoundPacksEnabled = p));
  },
  98,
);
