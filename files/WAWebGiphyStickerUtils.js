__d(
  "WAWebGiphyStickerUtils",
  ["WAWebExternalStickerUtils"],
  function (t, n, r, o, a, i, l) {
    var e = new Set(["g", "pg", "pg-13"]),
      s = [
        [5, 4],
        [4, 3],
        [3, 2],
        [16, 9],
        [2, 1],
      ],
      u = [2, 1];
    function c(e) {
      var t;
      if (e <= o("WAWebExternalStickerUtils").SQUARE_STICKER_ASPECT_RATIO)
        return { aspect_ratios: "1x1" };
      var n =
          (t = s.find(function (t) {
            var n = t[0],
              r = t[1];
            return n / r >= e;
          })) != null
            ? t
            : u,
        r = n[0],
        a = n[1];
      return { min_aspect_ratio: a + "x" + r, max_aspect_ratio: r + "x" + a };
    }
    function d(t, n) {
      if (!t.id || t.is_low_contrast === !0 || !e.has(t.rating)) return null;
      for (var r of m(t.images)) {
        var o = p(r, n);
        if (o != null) {
          var a;
          return babelHelpers.extends({ id: t.id }, o, {
            accessibilityLabel:
              t.alt_text != null && t.alt_text !== ""
                ? t.alt_text
                : (a = t.title) != null
                  ? a
                  : null,
          });
        }
      }
      return null;
    }
    function m(e) {
      var t = e == null ? void 0 : e.fixed_height,
        n = e == null ? void 0 : e.fixed_width;
      return Number(t == null ? void 0 : t.width) >
        Number(t == null ? void 0 : t.height)
        ? [n, t, e == null ? void 0 : e.original]
        : [t, n, e == null ? void 0 : e.original];
    }
    function p(e, t) {
      var n = Number(e == null ? void 0 : e.width),
        r = Number(e == null ? void 0 : e.height),
        a = Number(e == null ? void 0 : e.webp_size),
        i = e == null ? void 0 : e.webp;
      return !o("WAWebExternalStickerUtils").hasExternalStickerDimensions(
        n,
        r,
        t,
      ) ||
        !Number.isFinite(a) ||
        a <= 0 ||
        a >= o("WAWebExternalStickerUtils").MAX_GIPHY_STICKER_SIZE_BYTES ||
        !o("WAWebExternalStickerUtils").isGiphyMediaURL(i)
        ? null
        : { url: i, width: n, height: r };
    }
    ((l.getGiphyAspectRatioParams = c), (l.parseGiphyStickerAsset = d));
  },
  98,
);
