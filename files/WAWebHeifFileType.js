__d(
  "WAWebHeifFileType",
  ["WAWebFileTypeFromBytes", "WAWebHeifGating", "WAWebMimeTypes"],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
        "heic",
        "heix",
        "heim",
        "heis",
        "hevc",
        "hevx",
        "hevm",
        "hevs",
      ]),
      s = new Set(["mif1", "msf1"]),
      u = new Set(["avif", "avis"]);
    function c(e) {
      return (
        o("WAWebMimeTypes").isHeifMimeType(e) &&
        o("WAWebHeifGating").isHeifSupported()
      );
    }
    function d(e) {
      var t = o("WAWebFileTypeFromBytes").fileTypeFromBytes(e);
      if (t != null && t.ext !== "mp4" && t.ext !== "mov") return t;
      var n = m(e);
      return n != null && o("WAWebHeifGating").isHeifSupported() ? n : t;
    }
    function m(t) {
      if (_(t, 4) !== "ftyp") return null;
      var n = _(t, 8);
      return e.has(n)
        ? { ext: "heic", mime: "image/heic" }
        : s.has(n) && !p(t)
          ? { ext: "heif", mime: "image/heif" }
          : null;
    }
    function p(e) {
      for (
        var t = e[0] * 16777216 + e[1] * 65536 + e[2] * 256 + e[3],
          n = Math.min(t === 0 ? e.length : t, e.length),
          r = 16;
        r + 4 <= n;
        r += 4
      )
        if (u.has(_(e, r))) return !0;
      return !1;
    }
    function _(e, t) {
      return String.fromCharCode.apply(
        String,
        Array.from(e.subarray(t, t + 4)),
      );
    }
    ((l.isSupportedHeifMimeType = c),
      (l.sniffAttachmentFileType = d),
      (l.matchHeifSignature = m));
  },
  98,
);
