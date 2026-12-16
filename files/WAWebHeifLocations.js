__d(
  "WAWebHeifLocations",
  ["WAWebHeifItems", "WAWebHeifParserTypes", "WAWebHeifReader", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, a, i) {
      var l = o("WAWebHeifReader").readHeifFullBox(e, t, [0, 1, 2]),
        c = l.reader,
        d = l.version,
        m = s(c, d),
        p = d === 2 ? 4 : 2,
        _ = c.number(p);
      o("WAWebHeifReader").requireHeif(
        _ <= o("WAWebHeifParserTypes").MAX_ITEMS,
        "location count",
      );
      for (var f = new Set(), g = 0; g < _; g++) {
        var h = o("WAWebHeifItems").getHeifItem(n, c.number(p));
        (o("WAWebHeifReader").requireHeif(
          !f.has(h.id),
          "duplicate location ID",
        ),
          f.add(h.id),
          (h.extents = u(c, d, m, r, a, i)));
      }
      c.finish();
    }
    function s(e, t) {
      var n = e.number(1),
        r = e.number(1),
        a = {
          offset: Math.floor(n / 16),
          length: n % 16,
          base: Math.floor(r / 16),
          index: r % 16,
        };
      return (
        o("WAWebHeifReader").requireHeif(
          [a.offset, a.length, a.base, a.index].every(function (e) {
            return e <= 8;
          }),
          "iloc field width",
        ),
        o("WAWebHeifReader").requireHeif(
          t > 0 || a.index === 0,
          "iloc reserved bits",
        ),
        a
      );
    }
    function u(e, t, n, r, a, i) {
      var l = t === 0 ? 0 : e.number(2);
      (o("WAWebHeifReader").requireHeif(
        l === 0 || l === 1,
        "unsupported construction method",
      ),
        o("WAWebHeifReader").requireHeif(
          e.number(2) === 0,
          "external data reference",
        ));
      var s = e.number(n.base),
        u = e.number(2);
      (o("WAWebHeifReader").requireHeif(u > 0, "empty extents"),
        (i.extents += u),
        o("WAWebHeifReader").requireHeif(
          i.extents <= o("WAWebHeifParserTypes").MAX_EXTENTS,
          "too many extents",
        ));
      for (
        var d = c(l, r, a),
          m = l === 0 ? 0 : d[0].body,
          p = [],
          _ = function () {
            var t;
            (t = o("WAWebHeifReader")).requireHeif(
              e.number(n.index) === 0,
              "unsupported extent index",
            );
            var r = t.safeHeifSum(s, e.number(n.offset)),
              a = t.safeHeifSum(m, r),
              i = e.number(n.length);
            (t.requireHeif(i > 0, "empty extent"),
              t.requireHeifRange(a, i, 0, e.bytes.byteLength),
              t.requireHeif(
                d.some(function (e) {
                  return (
                    a >= e.body &&
                    o("WAWebHeifReader").safeHeifSum(a, i) <= e.end
                  );
                }),
                "extent outside item data",
              ),
              p.push({ offset: a, length: i }));
          },
          f = 0;
        f < u;
        f++
      )
        _();
      return p;
    }
    function c(e, t, n) {
      if (e === 0) return t;
      if (n == null) throw r("err")("Invalid HEIF: missing idat");
      return [n];
    }
    l.readHeifLocations = e;
  },
  98,
);
