__d(
  "WAWebHeifParser",
  [
    "WAWebHeifCodec",
    "WAWebHeifColor",
    "WAWebHeifGeometry",
    "WAWebHeifItems",
    "WAWebHeifLocations",
    "WAWebHeifParserTypes",
    "WAWebHeifPayload",
    "WAWebHeifProperties",
    "WAWebHeifReader",
    "WAWebHeifRenderingItems",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      (t = o("WAWebHeifReader")).requireHeif(
        e.byteLength <= o("WAWebHeifParserTypes").MAX_FILE_BYTES,
        "file too large",
      );
      var n = { boxes: 0, extents: 0, references: 0 },
        r = t.readHeifBoxes(e, 0, e.byteLength, n);
      u(e, t.requiredHeifBox(r, "ftyp"));
      var a = t.requiredHeifBox(r, "meta");
      t.requireHeif(
        a.end - a.start <= o("WAWebHeifParserTypes").MAX_METADATA_BYTES,
        "metadata too large",
      );
      var i = t.readHeifFullBox(e, a, [0]),
        l = i.reader,
        s = t.readHeifBoxes(e, l.position, l.end, n),
        m = o("WAWebHeifItems").readHeifItems(
          e,
          t.requiredHeifBox(s, "iinf"),
          n,
        );
      (o("WAWebHeifLocations").readHeifLocations(
        e,
        t.requiredHeifBox(s, "iloc"),
        m,
        r.filter(function (e) {
          return e.type === "mdat";
        }),
        t.findHeifBox(s, "idat"),
        n,
      ),
        o("WAWebHeifProperties").readHeifProperties(
          e,
          t.requiredHeifBox(s, "iprp"),
          m,
          n,
        ));
      var p = t.findHeifBox(s, "iref");
      p != null && o("WAWebHeifItems").readHeifReferences(e, p, m, n);
      var _ = o("WAWebHeifItems").getHeifItem(
        m,
        c(e, o("WAWebHeifReader").requiredHeifBox(s, "pitm")),
      );
      return (
        o("WAWebHeifRenderingItems").materializeHeifRenderingItems(e, _, m),
        d(e, _, m)
      );
    }
    function s(e, t) {
      return o("WAWebHeifPayload").readHeifTileData(e, t);
    }
    function u(e, t) {
      o("WAWebHeifReader").requireHeif(
        t.end - t.start <= o("WAWebHeifParserTypes").MAX_METADATA_BYTES,
        "ftyp too large",
      );
      var n = new (o("WAWebHeifReader").HeifReader)(e, t.body, t.end),
        r = [n.fourCC()];
      for (n.number(4); n.position < n.end; ) r.push(n.fourCC());
      o("WAWebHeifReader").requireHeif(
        r.some(function (e) {
          return ["heic", "heix", "hevc", "hevx", "mif1"].includes(e);
        }),
        "unsupported file type",
      );
    }
    function c(e, t) {
      var n = o("WAWebHeifReader").readHeifFullBox(e, t, [0, 1]),
        r = n.reader,
        a = n.version,
        i = r.number(a === 0 ? 2 : 4);
      return (r.finish(), i);
    }
    function d(e, t, n) {
      var r,
        a = o("WAWebHeifGeometry").readHeifTransforms(e, t);
      if (t.type !== "grid") {
        var i = p(e, t);
        return babelHelpers.extends(
          { width: i.width, height: i.height, rows: 1, columns: 1 },
          a,
          { tiles: [i] },
        );
      }
      var l = o("WAWebHeifGeometry").readHeifGrid(e, t),
        s = o("WAWebHeifColor").readHeifColorSpace(e, t.properties.get("colr")),
        u = (r = t.references.get("dimg")) != null ? r : [];
      o("WAWebHeifReader").requireHeif(
        u.length <= o("WAWebHeifParserTypes").MAX_TILES &&
          new Set(u).size === u.length,
        "grid tile references",
      );
      var c = 0,
        d = u.map(function (t) {
          var r = o("WAWebHeifItems").getHeifItem(n, t);
          ((c += o("WAWebHeifPayload").validateHeifExtents(e, r.extents)),
            o("WAWebHeifReader").requireHeif(
              c <= o("WAWebHeifParserTypes").MAX_FILE_BYTES,
              "aggregate tile data too large",
            ));
          var a = p(e, r);
          m(a, s, r.properties.has("colr"));
          var i = o("WAWebHeifGeometry").readHeifTransforms(e, r);
          return (
            o("WAWebHeifReader").requireHeif(
              i.rotation === 0 && i.mirror == null,
              "transformed grid tile",
            ),
            a
          );
        });
      return (
        o("WAWebHeifGeometry").validateHeifGridTiles(l, d),
        babelHelpers.extends({}, l, a, { tiles: d })
      );
    }
    function m(e, t, n) {
      if (!(t == null || (n && e.colorSpace == null))) {
        var r = e.colorSpace;
        (r != null &&
          o("WAWebHeifReader").requireHeif(
            r.primaries === t.primaries &&
              r.transfer === t.transfer &&
              r.matrix === t.matrix &&
              r.fullRange === t.fullRange,
            "conflicting grid color",
          ),
          (e.colorSpace = t));
      }
    }
    function p(e, t) {
      (o("WAWebHeifReader").requireHeif(
        t.type === "hvc1",
        "unsupported image item type",
      ),
        o("WAWebHeifReader").requireHeif(
          !t.references.has("dimg"),
          "derived HEVC item",
        ));
      var n = o("WAWebHeifGeometry").readHeifDimensions(
          e,
          o("WAWebHeifProperties").requiredHeifProperty(t, "ispe"),
        ),
        r = o("WAWebHeifCodec").readHeifCodec(
          e,
          o("WAWebHeifProperties").requiredHeifProperty(t, "hvcC"),
        ),
        a = r.codec,
        i = r.description,
        l = r.lengthSize,
        s = o("WAWebHeifColor").readHeifColorSpace(e, t.properties.get("colr")),
        u = babelHelpers.extends({}, n, {
          codec: a,
          description: i,
          extents: t.extents,
        });
      return (
        s != null && (u.colorSpace = s),
        o("WAWebHeifPayload").validateHeifTilePayload(e, u, l),
        u
      );
    }
    ((l.parseHeif = e), (l.readHeifTileData = s));
  },
  98,
);
