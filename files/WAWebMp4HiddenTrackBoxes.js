__d(
  "WAWebMp4HiddenTrackBoxes",
  ["WAWebMp4Boxes"],
  function (t, n, r, o, a, i, l) {
    var e = [
        "stsd",
        "stts",
        "stsz",
        "stz2",
        "stsc",
        "stco",
        "co64",
        "ctts",
        "stss",
      ],
      s = [
        "mp4a",
        "enca",
        "alac",
        "ac-3",
        "ec-3",
        "ac-4",
        "Opus",
        "fLaC",
        "samr",
        "sawb",
        "sowt",
        "twos",
        "ulaw",
        "alaw",
        "mha1",
        "mha2",
        "mhm1",
        "mhm2",
        "dtsc",
        "dtse",
        "dtsh",
        "dtsl",
        "dtsx",
        "ima4",
        "raw ",
        "in24",
        "in32",
        "fl32",
        "fl64",
        ".mp3",
        "lpcm",
        "ms\0U",
        "ms\0",
      ],
      u = [
        "avc1",
        "avc3",
        "hvc1",
        "hev1",
        "mp4v",
        "encv",
        "s263",
        "h263",
        "H263",
        "dvav",
        "dva1",
        "dvhe",
        "dvh1",
        "dav1",
        "vp08",
        "vp09",
        "av01",
        "apv1",
      ],
      c = new Set(
        []
          .concat(e, s, u, [
            "stbl",
            "moof",
            "mfra",
            "moov",
            "trak",
            "tkhd",
            "mdia",
            "mdhd",
            "minf",
            "mvhd",
            "mvex",
            "trex",
            "traf",
            "edts",
            "elst",
            "esds",
            "av1C",
            "mhaC",
            "apvC",
            "frma",
            "mett",
          ])
          .map(b),
      ),
      d = new Set(
        ["udta", "dinf", "meta", "ilst", "sinf", "schi", "wave"].map(b),
      ),
      m = b("meta"),
      p = b("udta"),
      _ = b("ilst"),
      f = 8,
      g = new Set(e.map(b));
    function h(e, t, n, r) {
      return (
        n === void 0 && (n = 0),
        r === void 0 && (r = !1),
        t.some(function (t) {
          if (c.has(t.type)) return !0;
          if (!r && !d.has(t.type)) return !1;
          var o = y(e, t);
          return n >= f || o == null || h(e, o, n + 1, t.type === _);
        })
      );
    }
    function y(e, t) {
      var n = C(e, t),
        r = o("WAWebMp4Boxes").readBoxes(e, n, t.end),
        a = t.end - 4;
      return r != null || t.type !== p || a < n || e.getUint32(a, !1) !== 0
        ? r
        : o("WAWebMp4Boxes").readBoxes(e, n, a);
    }
    function C(e, t) {
      return t.type === m &&
        t.start + 4 <= t.end &&
        e.getUint32(t.start, !1) === 0
        ? t.start + 4
        : t.start;
    }
    function b(e) {
      return Array.from(e).reduce(function (e, t) {
        return e * 256 + t.charCodeAt(0);
      }, 0);
    }
    ((l.SAMPLE_TABLE_BOXES = g), (l.hidesTrackBox = h));
  },
  98,
);
