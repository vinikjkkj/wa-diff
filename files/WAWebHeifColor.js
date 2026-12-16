__d(
  "WAWebHeifColor",
  ["WAWebHeifReader"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        1: "bt709",
        5: "bt470bg",
        6: "smpte170m",
        9: "bt2020",
        12: "smpte432",
      },
      s = {
        1: "bt709",
        6: "smpte170m",
        8: "linear",
        13: "iec61966-2-1",
        14: "bt709",
        15: "bt709",
        16: "pq",
        18: "hlg",
      },
      u = {
        0: "rgb",
        1: "bt709",
        5: "bt470bg",
        6: "smpte170m",
        9: "bt2020-ncl",
      };
    function c(t, n) {
      if (n == null) return null;
      var r = new (o("WAWebHeifReader").HeifReader)(t, n.body, n.end);
      o("WAWebHeifReader").requireHeif(
        r.fourCC() === "nclx",
        "unsupported color profile",
      );
      var a = r.number(2),
        i = r.number(2),
        l = r.number(2),
        c = r.number(1);
      (o("WAWebHeifReader").requireHeif(
        c === 0 || c === 128,
        "color range reserved bits",
      ),
        r.finish());
      var d = e[a],
        m = s[i],
        p = u[l];
      return d == null || m == null || p == null
        ? null
        : { primaries: d, transfer: m, matrix: p, fullRange: c === 128 };
    }
    l.readHeifColorSpace = c;
  },
  98,
);
