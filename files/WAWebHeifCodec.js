__d(
  "WAWebHeifCodec",
  ["WAWebHeifParserTypes", "WAWebHeifPayload", "WAWebHeifReader"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = new (o("WAWebHeifReader").HeifReader)(e, t.body, t.end);
      (o("WAWebHeifReader").requireHeif(
        t.end - t.body >= 23,
        "hvcC header length",
      ),
        o("WAWebHeifReader").requireHeif(
          t.end - t.body <= o("WAWebHeifParserTypes").MAX_HVCC_BYTES,
          "hvcC too large",
        ));
      for (var r = [], a = 0; a < 23; a++) r.push(n.number(1));
      return (
        s(r),
        u(n, r[22]),
        n.finish(),
        {
          codec: d(r),
          description: e.subarray(t.body, t.end),
          lengthSize: (r[21] % 4) + 1,
        }
      );
    }
    function s(e) {
      (o("WAWebHeifReader").requireHeif(
        e[0] === 1 && e[1] % 32 !== 0 && e[12] !== 0,
        "hvcC profile header",
      ),
        o("WAWebHeifReader").requireHeif(e[13] >= 240, "hvcC reserved bits"),
        o("WAWebHeifReader").requireHeif(
          e[15] >= 252 && e[16] >= 252,
          "hvcC reserved bits",
        ),
        o("WAWebHeifReader").requireHeif(
          e[17] >= 248 && e[18] >= 248,
          "hvcC reserved bits",
        ),
        o("WAWebHeifReader").requireHeif(
          e[21] % 4 !== 2,
          "hvcC length/temporal header",
        ));
    }
    function u(e, t) {
      for (var n = new Set(), r = 0, a = 0; a < t; a++) {
        var i,
          l = e.number(1),
          s = l % 64;
        ((i = o("WAWebHeifReader")).requireHeif(
          Math.floor(l / 64) % 2 === 0,
          "hvcC array reserved bit",
        ),
          i.requireHeif(!n.has(s), "duplicate hvcC NAL array"),
          n.add(s));
        var u = e.number(2);
        (i.requireHeif(u > 0, "empty hvcC NAL array"),
          (r += u),
          i.requireHeif(
            r <= o("WAWebHeifParserTypes").MAX_EXTENTS,
            "too many configuration NAL units",
          ));
        for (var d = 0; d < u; d++) c(e, s);
      }
      o("WAWebHeifReader").requireHeif(
        [32, 33, 34].every(function (e) {
          return n.has(e);
        }),
        "missing HEVC parameter sets",
      );
    }
    function c(e, t) {
      var n = e.number(2);
      o("WAWebHeifReader").requireHeif(n >= 2, "configuration NAL length");
      var r = e.number(1);
      (o("WAWebHeifPayload").validateHeifNalHeader(r, e.number(1)),
        o("WAWebHeifReader").requireHeif(
          Math.floor(r / 2) % 64 === t,
          "configuration NAL type",
        ),
        e.skip(n - 2));
    }
    function d(e) {
      for (
        var t = ["", "A", "B", "C"][Math.floor(e[1] / 64)],
          n = Math.floor(e[1] / 32) % 2 !== 0 ? "H" : "L",
          r =
            e[2] * Math.pow(2, 24) + e[3] * Math.pow(2, 16) + e[4] * 256 + e[5],
          o = 0,
          a = 0;
        a < 32;
        a++
      )
        ((o = o * 2 + (r % 2)), (r = Math.floor(r / 2)));
      for (
        var i = [
            "hvc1",
            "" + t + (e[1] % 32),
            o.toString(16).toUpperCase(),
            "" + n + e[12],
          ],
          l = e.slice(6, 12);
        l.length > 0 && l[l.length - 1] === 0;
      )
        l.pop();
      for (var s of l) i.push(s.toString(16).toUpperCase().padStart(2, "0"));
      return i.join(".");
    }
    l.readHeifCodec = e;
  },
  98,
);
