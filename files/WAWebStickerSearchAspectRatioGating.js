__d(
  "WAWebStickerSearchAspectRatioGating",
  ["WAWebABProps", "WAWebExternalStickerUtils"],
  function (t, n, r, o, a, i, l) {
    function e() {
      if (
        !o("WAWebABProps").getABPropConfigValue(
          "sticker_non_square_sending_enabled",
        )
      )
        return o("WAWebExternalStickerUtils").SQUARE_STICKER_ASPECT_RATIO;
      var e = o("WAWebABProps").getABPropConfigValue(
        "sticker_search_max_aspect_ratio",
      );
      return Number.isNaN(e)
        ? o("WAWebExternalStickerUtils").MAX_EXTERNAL_STICKER_ASPECT_RATIO
        : Math.min(
            Math.max(
              e,
              o("WAWebExternalStickerUtils").SQUARE_STICKER_ASPECT_RATIO,
            ),
            o("WAWebExternalStickerUtils").MAX_EXTERNAL_STICKER_ASPECT_RATIO,
          );
    }
    l.getStickerSearchMaxAspectRatio = e;
  },
  98,
);
