__d(
  "WAWebHeifGeometry",
  [
    "WAWebHeifParserTypes",
    "WAWebHeifPayload",
    "WAWebHeifProperties",
    "WAWebHeifReader",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = o("WAWebHeifReader").readHeifFullBox(e, t, [0]),
        r = n.reader,
        a = r.number(4),
        i = r.number(4);
      return (r.finish(), s(a, i), { width: a, height: i });
    }
    function s(e, t) {
      (o("WAWebHeifReader").requireHeif(
        Number.isSafeInteger(e) &&
          e > 0 &&
          e <= o("WAWebHeifParserTypes").MAX_SIDE,
        "image width",
      ),
        o("WAWebHeifReader").requireHeif(
          Number.isSafeInteger(t) &&
            t > 0 &&
            t <= o("WAWebHeifParserTypes").MAX_SIDE,
          "image height",
        ),
        o("WAWebHeifReader").requireHeif(
          e * t <= o("WAWebHeifParserTypes").MAX_PIXELS,
          "image pixels",
        ));
    }
    function u(e, t) {
      var n,
        r = (n = m(e, t.properties.get("irot"), 3)) != null ? n : 0,
        o = m(e, t.properties.get("imir"), 1),
        a = Array.from(t.properties.keys());
      return (
        o != null &&
          r % 2 === 1 &&
          a.indexOf("imir") < a.indexOf("irot") &&
          (o = 1 - o),
        { rotation: r, mirror: o }
      );
    }
    function c(t, n) {
      var r = new (o("WAWebHeifPayload").HeifExtentReader)(t, n.extents);
      o("WAWebHeifReader").requireHeif(r.number(1) === 0, "grid version");
      var a = r.number(1);
      o("WAWebHeifReader").requireHeif(a <= 1, "grid flags");
      var i = r.number(1) + 1,
        l = r.number(1) + 1;
      o("WAWebHeifReader").requireHeif(
        i * l <= o("WAWebHeifParserTypes").MAX_TILES,
        "too many grid tiles",
      );
      var u = a === 0 ? 2 : 4,
        c = r.number(u),
        d = r.number(u);
      (o("WAWebHeifReader").requireHeif(
        r.remaining === 0,
        "grid payload length",
      ),
        s(c, d));
      var m = e(t, o("WAWebHeifProperties").requiredHeifProperty(n, "ispe"));
      return (
        o("WAWebHeifReader").requireHeif(
          c === m.width && d === m.height,
          "grid ispe mismatch",
        ),
        { width: c, height: d, rows: i, columns: l }
      );
    }
    function d(e, t) {
      var n;
      (n = o("WAWebHeifReader")).requireHeif(
        t.length === e.rows * e.columns,
        "grid tile count mismatch",
      );
      var r = t[0];
      (n.requireHeif(r != null, "missing grid tiles"),
        n.requireHeif(
          t.reduce(function (e, t) {
            return e + t.width * t.height;
          }, 0) <= o("WAWebHeifParserTypes").MAX_PIXELS,
          "aggregate tile pixels",
        ),
        n.requireHeif(
          t.every(function (e) {
            return e.width === r.width && e.height === r.height;
          }),
          "inconsistent tile dimensions",
        ),
        n.requireHeif(
          e.width <= r.width * e.columns && e.width > r.width * (e.columns - 1),
          "grid width coverage",
        ),
        o("WAWebHeifReader").requireHeif(
          e.height <= r.height * e.rows && e.height > r.height * (e.rows - 1),
          "grid height coverage",
        ));
    }
    function m(e, t, n) {
      if (t == null) return null;
      var r = new (o("WAWebHeifReader").HeifReader)(e, t.body, t.end),
        a = r.number(1);
      return (
        o("WAWebHeifReader").requireHeif(a <= n, "transform reserved bits"),
        r.finish(),
        a
      );
    }
    ((l.readHeifDimensions = e),
      (l.validateHeifDimensions = s),
      (l.readHeifTransforms = u),
      (l.readHeifGrid = c),
      (l.validateHeifGridTiles = d));
  },
  98,
);
