__d(
  "WAWebHeifProperties",
  ["WAWebHeifItems", "WAWebHeifParserTypes", "WAWebHeifReader", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["hvcC", "ispe", "irot", "imir", "colr"]);
    function s(e, t, n, r) {
      var a,
        i = (a = o("WAWebHeifReader")).readHeifBoxes(e, t.body, t.end, r),
        l = a.requiredHeifBox(i, "ipco"),
        s = a.readHeifBoxes(e, l.body, l.end, r),
        c = a.requiredHeifBox(i, "ipma"),
        d = a.readHeifFullBox(e, c, [0, 1], 1),
        m = d.flags,
        p = d.reader,
        _ = d.version,
        f = p.number(4);
      a.requireHeif(
        f <= o("WAWebHeifParserTypes").MAX_ITEMS,
        "association count",
      );
      for (var g = new Set(), h = 0; h < f; h++) {
        var y = o("WAWebHeifItems").getHeifItem(n, p.number(_ === 0 ? 2 : 4));
        (o("WAWebHeifReader").requireHeif(
          !g.has(y.id),
          "duplicate association ID",
        ),
          g.add(y.id),
          u(e, p, m, y, s));
      }
      p.finish();
    }
    function u(e, t, n, a, i) {
      for (
        var l = n === 0 ? 1 : 2,
          s = n === 0 ? 128 : 32768,
          u = t.number(1),
          d = new Set(),
          m = new Set(),
          p = 0;
        p < u;
        p++
      ) {
        var _ = t.number(l),
          f = _ % s,
          g = _ >= s;
        if (
          (o("WAWebHeifReader").requireHeif(
            f !== 0 || !g,
            "essential property index zero",
          ),
          f !== 0)
        ) {
          (o("WAWebHeifReader").requireHeif(
            !d.has(f),
            "duplicate property association",
          ),
            d.add(f));
          var h = i[f - 1];
          if (h == null)
            throw r("err")("Invalid HEIF: dangling property reference");
          var y = c(e, h, m);
          (y != null && y !== "nclx" && !g) ||
            a.associations.push({ property: h, essential: g });
        }
      }
    }
    function c(e, t, n) {
      if (t.type !== "colr") return null;
      var r = new (o("WAWebHeifReader").HeifReader)(e, t.body, t.end),
        a = r.fourCC();
      return (
        o("WAWebHeifReader").requireHeif(!n.has(a), "duplicate color type"),
        n.add(a),
        a
      );
    }
    function d(e) {
      for (var t of e.associations) {
        var n = t.essential,
          r = t.property;
        m(e, r, n);
      }
    }
    function m(t, n, r) {
      (o("WAWebHeifReader").requireHeif(
        !r || e.has(n.type),
        "unsupported essential property " + n.type,
      ),
        o("WAWebHeifReader").requireHeif(
          n.type !== "clap",
          "unsupported clean aperture",
        ),
        e.has(n.type) &&
          (o("WAWebHeifReader").requireHeif(
            !t.properties.has(n.type),
            "duplicate required property",
          ),
          t.properties.set(n.type, n)));
    }
    function p(e, t) {
      var n = e.properties.get(t);
      if (n == null) throw r("err")("Invalid HEIF: missing " + t + " property");
      return n;
    }
    ((l.readHeifProperties = s),
      (l.materializeHeifProperties = d),
      (l.requiredHeifProperty = p));
  },
  98,
);
