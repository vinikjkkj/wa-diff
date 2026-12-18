__d(
  "WAWebFirstPartyStickerSound",
  ["WABase64", "WAWebSoundStickerGating"],
  function (t, n, r, o, a, i, l) {
    var e = { "supplements[]": "sound" },
      s = "audio-",
      u = 32,
      c = 32,
      d = 64,
      m = 100,
      p = { kind: "unreadable" };
    function _() {
      return o("WAWebSoundStickerGating").isFirstPartyStickerSoundPacksEnabled()
        ? e
        : {};
    }
    function f(e) {
      if (
        e == null ||
        typeof e != "object" ||
        !Object.keys(e).some(function (e) {
          return e.startsWith(s);
        })
      )
        return null;
      var t = g(e["audio-direct-path"]),
        n = h(e["audio-media-key"], u),
        r = h(e["audio-file-hash"], c),
        o = h(e["audio-enc-file-hash"], c),
        a = g(e["audio-mimetype"]),
        i = y(e["audio-file-size"]);
      return t == null ||
        n == null ||
        r == null ||
        o == null ||
        a == null ||
        i == null
        ? p
        : {
            kind: "downloadable",
            directPath: t,
            url: g(e["audio-url"]),
            mediaKey: n,
            filehash: r,
            encFilehash: o,
            mimetype: a,
            size: i,
            waveform: C(e["audio-waveform"]),
          };
    }
    function g(e) {
      return typeof e == "string" && e.length > 0 ? e : null;
    }
    function h(e, t) {
      var n = g(e);
      if (n == null) return null;
      try {
        return o("WABase64").decodeB64(n).byteLength === t ? n : null;
      } catch (e) {
        return null;
      }
    }
    function y(e) {
      var t = typeof e == "string" && /^\d+$/.test(e) ? Number(e) : e;
      return typeof t == "number" && Number.isSafeInteger(t) && t > 0
        ? t
        : null;
    }
    function C(e) {
      return !Array.isArray(e) || e.length === 0 || e.length > d || !e.every(b)
        ? null
        : o("WABase64").encodeB64(Uint8Array.from(e));
    }
    function b(e) {
      return typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= m;
    }
    ((l.getFirstPartyStickerSoundPackParams = _),
      (l.parseFirstPartyStickerSound = f));
  },
  98,
);
