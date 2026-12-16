__d(
  "WAWebHeifItems",
  ["WAWebHeifParserTypes", "WAWebHeifReader", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r = o("WAWebHeifReader").readHeifFullBox(e, t, [0, 1]),
        a = r.reader,
        i = r.version,
        l = a.number(i === 0 ? 2 : 4);
      o("WAWebHeifReader").requireHeif(
        l > 0 && l <= o("WAWebHeifParserTypes").MAX_ITEMS,
        "item count",
      );
      var s = o("WAWebHeifReader").readHeifBoxes(e, a.position, a.end, n);
      o("WAWebHeifReader").requireHeif(s.length === l, "iinf count mismatch");
      var u = new Map();
      for (var d of s) {
        var m = c(e, d);
        (o("WAWebHeifReader").requireHeif(!u.has(m.id), "duplicate item ID"),
          u.set(m.id, m));
      }
      return u;
    }
    function s(e, t) {
      var n = e.get(t);
      if (n == null) throw r("err")("Invalid HEIF: dangling item reference");
      return n;
    }
    function u(e, t, n, r) {
      var a = o("WAWebHeifReader").readHeifFullBox(e, t, [0, 1]),
        i = a.reader,
        l = a.version,
        s = l === 0 ? 2 : 4,
        u = o("WAWebHeifReader").readHeifBoxes(e, i.position, i.end, r);
      for (var c of u) d(e, c, s, n, r);
    }
    function c(e, t) {
      o("WAWebHeifReader").requireHeif(t.type === "infe", "iinf entry");
      var n = o("WAWebHeifReader").readHeifFullBox(e, t, [2, 3], 1),
        r = n.reader,
        a = n.version,
        i = r.number(a === 2 ? 2 : 4);
      (o("WAWebHeifReader").requireHeif(i > 0, "zero item ID"),
        o("WAWebHeifReader").requireHeif(r.number(2) === 0, "protected item"));
      var l = r.fourCC();
      return (
        r.terminatedString(),
        l === "mime"
          ? (r.terminatedString(), r.position < r.end && r.terminatedString())
          : l === "uri " && r.terminatedString(),
        r.finish(),
        {
          id: i,
          type: l,
          extents: [],
          associations: [],
          properties: new Map(),
          references: new Map(),
        }
      );
    }
    function d(e, t, n, r, a) {
      var i,
        l = new (i = o("WAWebHeifReader")).HeifReader(e, t.body, t.end),
        u = s(r, l.number(n));
      i.requireHeif(!u.references.has(t.type), "duplicate item reference");
      var c = l.number(2);
      (i.requireHeif(c > 0, "empty reference"),
        (a.references += c),
        i.requireHeif(
          a.references <= o("WAWebHeifParserTypes").MAX_EXTENTS,
          "too many references",
        ));
      for (var d = [], m = 0; m < c; m++) {
        var p = l.number(n);
        (s(r, p),
          o("WAWebHeifReader").requireHeif(p !== u.id, "self reference"),
          d.push(p));
      }
      (l.finish(), u.references.set(t.type, d));
    }
    ((l.readHeifItems = e), (l.getHeifItem = s), (l.readHeifReferences = u));
  },
  98,
);
