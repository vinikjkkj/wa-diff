__d(
  "WAWebGifPanelGifInfo",
  ["WAWebGifPanelConstants", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e =
        r("gkx")("26258") && !r("gkx")("30253")
          ? "3o85xmWDYKgihhIKSA"
          : "SPCZpy9mSOFVRbCLsuM5xWGUgcefkuCn",
      s = 0,
      u = function (t) {
        var e = t.accessibilityLabel,
          n = t.nonVideoUrl,
          r = t.previewUrl,
          a = t.provider,
          i = a === void 0 ? "giphy" : a,
          l = t.rank,
          u = t.trending,
          c = t.url,
          d = t.width;
        ((this.rank = l),
          (this.gifId = ++s),
          (this.url = c),
          (this.previewUrl = r != null && r !== "" ? r : c),
          (this.nonVideoUrl = n),
          (this.width = d),
          (this.widthStr = d + "px"),
          (this.ratioStr =
            Math.ceil(
              (100 * o("WAWebGifPanelConstants").TARGET_GIF_HEIGHT) / d,
            ) + "%"),
          (this.trending = u),
          (this.accessibilityLabel = e),
          (this.provider = i));
      },
      c = [
        "en",
        "es",
        "pt",
        "id",
        "fr",
        "ar",
        "tr",
        "th",
        "vi",
        "de",
        "it",
        "ja",
        "zh-CN",
        "zh-TW",
        "ru",
        "ko",
        "pl",
        "nl",
        "ro",
        "hu",
        "sv",
        "cs",
        "hi",
        "bn",
        "da",
        "fa",
        "tl",
        "fi",
        "iw",
        "ms",
        "no",
        "uk",
      ];
    ((l.GIPHY_KEY = e), (l.GifInfo = u), (l.GIPHY_LOCALES = c));
  },
  98,
);
