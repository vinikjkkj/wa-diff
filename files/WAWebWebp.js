__d(
  "WAWebWebp",
  ["$InternalEnum", "WABinary", "WALogger", "WATypedArraysEqual"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = n("$InternalEnum")({
        VP8X: "VP8X",
        ANMF: "ANMF",
        EXIF: "EXIF",
        XMP: "XMP ",
      }),
      c = 12,
      d = 8,
      m = 4,
      p = 20,
      _ = 2,
      f = 125,
      g = 0;
    function h(e, t) {
      for (var n = L(t), o = c; o + d <= e.byteLength; ) {
        var a = e.subarray(o, o + m),
          i = y(e, o),
          l = i + (i % 2);
        if (r("WATypedArraysEqual")(a, n))
          return o + d + i <= e.byteLength
            ? { position: o, size: l + d }
            : null;
        o += d + l;
      }
      return null;
    }
    function y(e, t) {
      return S(e.subarray(t + m, t + d));
    }
    function C(t) {
      if (!b(t))
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Sticker file not extended format.",
              ])),
          ),
          null
        );
      var n = h(t, u.EXIF);
      if (!n) return null;
      for (
        var r = t.slice(n.position, n.position + n.size),
          a,
          i,
          l = r.byteLength;
        l > 0;
        --l
      )
        if (i == null && r[l] === f) i = l;
        else if (i != null && r[l] === g) {
          a = l + 1;
          break;
        }
      return a == null || i == null
        ? (o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "JSON not found in sticker file",
              ])),
          ),
          null)
        : { position: n.position + a, size: i - a + 1 };
    }
    function b(e) {
      var t = e.slice(c, c + m);
      return r("WATypedArraysEqual")(t, L(u.VP8X));
    }
    function v(e) {
      var t = new Uint8Array(e);
      return b(t) && (_ & t[p]) !== 0;
    }
    function S(e) {
      return e.reduce(function (e, t, n) {
        return e + t * Math.pow(2, n * 8);
      }, 0);
    }
    function R(e) {
      var t = new (o("WABinary").Binary)();
      return (t.writeUint32(e, !0), t.readByteArrayView());
    }
    function L(e) {
      var t = new (o("WABinary").Binary)();
      return (t.writeString(e), t.readByteArrayView());
    }
    ((l.Chunk = u),
      (l.CHUNK_HEADER_SIZE = d),
      (l.FOUR = m),
      (l.findWebpChunk = h),
      (l.readChunkSize = y),
      (l.findWebpMetadata = C),
      (l.isExtendedFile = b),
      (l.isAnimatedWebp = v),
      (l.littleEndianToNumber = S),
      (l.numberToLittleEndian = R),
      (l.stringToUint8 = L));
  },
  98,
);
