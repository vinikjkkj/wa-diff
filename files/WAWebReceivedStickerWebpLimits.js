__d(
  "WAWebReceivedStickerWebpLimits",
  ["WABlobToArrayBuffer", "WAWebReceivedStickerLimits"],
  function (t, n, r, o, a, i, l) {
    var e = 12,
      s = 8,
      u = 16,
      c = 16384,
      d = 4,
      m = "sound-sha256",
      p = 64,
      _ = 125;
    async function f(e) {
      if (e.size > o("WAWebReceivedStickerLimits").STICKER_MAX_FILE_BYTES)
        throw new (o("WAWebReceivedStickerLimits").StickerExceedsLimitsError)(
          e.size + " bytes",
        );
      return g(
        new Uint8Array(await o("WABlobToArrayBuffer").blobToArrayBuffer(e)),
      );
    }
    function g(e) {
      if (e.byteLength > o("WAWebReceivedStickerLimits").STICKER_MAX_FILE_BYTES)
        throw new (o("WAWebReceivedStickerLimits").StickerExceedsLimitsError)(
          e.byteLength + " bytes",
        );
      var t = S(e);
      if (t == null || t.width === 0 || t.height === 0)
        throw new (o("WAWebReceivedStickerLimits").StickerExceedsLimitsError)(
          "not a WebP with a readable size",
        );
      if (t.malformedRiff)
        throw new (o("WAWebReceivedStickerLimits").StickerExceedsLimitsError)(
          "a chunk runs past the RIFF data, or bytes follow it",
        );
      if (
        t.width > o("WAWebReceivedStickerLimits").STICKER_MAX_SIDE_PX ||
        t.height > o("WAWebReceivedStickerLimits").STICKER_MAX_SIDE_PX
      )
        throw new (o("WAWebReceivedStickerLimits").StickerExceedsLimitsError)(
          t.width + "x" + t.height + " px",
        );
      if (t.frameCount > o("WAWebReceivedStickerLimits").STICKER_MAX_FRAMES)
        throw new (o("WAWebReceivedStickerLimits").StickerExceedsLimitsError)(
          "over " +
            o("WAWebReceivedStickerLimits").STICKER_MAX_FRAMES +
            " frames",
        );
      return { soundSha256: E(e, t) };
    }
    function h(e) {
      var t = S(e);
      if (t == null) return !1;
      var n = t.width * t.height * d * Math.max(t.frameCount, 1);
      return (
        t.malformedRiff ||
        t.frameCount > o("WAWebReceivedStickerLimits").STICKER_MAX_FRAMES ||
        n > o("WAWebReceivedStickerLimits").STICKER_MAX_DECODED_FRAME_BYTES
      );
    }
    var y = function (t, n, r, o, a) {
        a >= 10 && L(t, r.getUint16(o + 6, !0) % c, r.getUint16(o + 8, !0) % c);
      },
      C = function (t, n, r, o, a) {
        if (a >= 5) {
          var e = r.getUint32(o + 1, !0);
          L(t, (e % c) + 1, (Math.floor(e / c) % c) + 1);
        }
      },
      b = { "VP8 ": y, VP8L: C },
      v = {
        VP8X: function (t, n, r, o, a) {
          a >= 10 && L(t, 1 + I(r, o + 4), 1 + I(r, o + 7));
        },
        "VP8 ": y,
        VP8L: C,
        ANMF: function (t, n, r, o, a) {
          (t.frameCount++,
            a >= 12 && L(t, 1 + I(r, o + 6), 1 + I(r, o + 9)),
            R(n, r, o + u, o + a, t, b));
        },
        EXIF: function (t, n, r, o, a) {
          var e;
          (e = t.exif) != null || (t.exif = { start: o, end: o + a });
        },
      };
    function S(t) {
      if (t.byteLength < e || k(t, 0) !== "RIFF" || k(t, 8) !== "WEBP")
        return null;
      var n = new DataView(t.buffer, t.byteOffset, t.byteLength),
        r = 8 + n.getUint32(4, !0),
        o = Math.min(t.byteLength, r),
        a = {
          width: 0,
          height: 0,
          frameCount: 0,
          exif: null,
          malformedRiff: t.byteLength > r,
        };
      return (R(t, n, e, o, a, v), a);
    }
    function R(e, t, n, r, a, i) {
      for (
        var l = n;
        l + s <= r &&
        a.frameCount <= o("WAWebReceivedStickerLimits").STICKER_MAX_FRAMES;
      ) {
        var u,
          c = t.getUint32(l + 4, !0),
          d = l + s;
        if (c > r - d) {
          a.malformedRiff = !0;
          return;
        }
        ((u = i[k(e, l)]) == null || u.call(i, a, e, t, d, c),
          (l = d + c + (c % 2)));
      }
    }
    function L(e, t, n) {
      ((e.width = Math.max(e.width, t)), (e.height = Math.max(e.height, n)));
    }
    function E(e, t) {
      var n = t.exif;
      if (n == null) return null;
      var r = e.subarray(n.start, n.end),
        o = r.lastIndexOf(_);
      if (o < 0) return null;
      var a = r.lastIndexOf(0, o) + 1,
        i;
      try {
        i = JSON.parse(new TextDecoder().decode(r.subarray(a, o + 1)));
      } catch (e) {
        return null;
      }
      var l = i != null && typeof i == "object" ? i[m] : null;
      return typeof l == "string" && l !== "" && l.length <= p ? l : null;
    }
    function k(e, t) {
      return String.fromCharCode(e[t], e[t + 1], e[t + 2], e[t + 3]);
    }
    function I(e, t) {
      return (
        e.getUint8(t) + e.getUint8(t + 1) * 256 + e.getUint8(t + 2) * 65536
      );
    }
    ((l.checkReceivedStickerBlob = f),
      (l.checkReceivedStickerWebp = g),
      (l.exceedsStickerDecodeBudget = h),
      (l.readStickerWebpInfo = S));
  },
  98,
);
