__d(
  "WAWebExternalStickerUtils",
  ["WAIsWebP", "WAWebUnsupportedExternalStickerAnimationError", "err"],
  function (t, n, r, o, a, i, l) {
    var e = 512e3,
      s = 512,
      u = 1,
      c = 2,
      d = new Set([
        "media.giphy.com",
        "media0.giphy.com",
        "media1.giphy.com",
        "media2.giphy.com",
        "media3.giphy.com",
        "media4.giphy.com",
        "i.giphy.com",
      ]),
      m = new Set([
        "static.klipy.com",
        "static1.klipy.com",
        "static2.klipy.com",
      ]),
      p = 8,
      _ = 1e4;
    function f(e) {
      return b(e, d);
    }
    function g(e) {
      return b(e, m);
    }
    function h(e) {
      return f(e) || g(e);
    }
    function y(e, t, n) {
      return C(e) && C(t) && Math.max(e, t) / Math.min(e, t) <= n;
    }
    function C(e) {
      return e != null && Number.isInteger(e) && e > 0 && e <= s;
    }
    function b(e, t) {
      if (e == null) return !1;
      try {
        var n = new URL(e);
        return (
          n.protocol === "https:" &&
          t.has(n.hostname) &&
          n.username === "" &&
          n.password === "" &&
          n.port === ""
        );
      } catch (e) {
        return !1;
      }
    }
    function v(e) {
      if (!o("WAIsWebP").isWebP(new Uint8Array(e)))
        throw r("err")("Invalid external sticker WebP signature");
      var t = new DataView(e);
      if (t.getUint32(4, !0) + 8 !== e.byteLength)
        throw r("err")("Invalid external sticker WebP size");
      for (var n = 0, a = 12; a < e.byteLength; ) {
        if (a + 8 > e.byteLength)
          throw r("err")("Invalid external sticker WebP chunk");
        var i = t.getUint32(a + 4, !0),
          l = a + 8 + i + (i % 2);
        if (l > e.byteLength)
          throw r("err")("Invalid external sticker WebP chunk");
        if (t.getUint32(a) === 1095650630) {
          if (i < 16)
            throw r("err")("Invalid external sticker animation frame");
          var s =
            t.getUint8(a + 20) +
            t.getUint8(a + 21) * 256 +
            t.getUint8(a + 22) * 65536;
          if (((n += s), s < p || n > _))
            throw new (o(
              "WAWebUnsupportedExternalStickerAnimationError",
            ).UnsupportedExternalStickerAnimationError)(
              "Unsupported external sticker animation",
            );
        }
        a = l;
      }
    }
    ((l.MAX_GIPHY_STICKER_SIZE_BYTES = e),
      (l.MAX_STICKER_DIMENSION = s),
      (l.SQUARE_STICKER_ASPECT_RATIO = u),
      (l.MAX_EXTERNAL_STICKER_ASPECT_RATIO = c),
      (l.isGiphyMediaURL = f),
      (l.isKlipyMediaURL = g),
      (l.isExternalStickerMediaURL = h),
      (l.hasExternalStickerDimensions = y),
      (l.validateExternalStickerWebP = v));
  },
  98,
);
