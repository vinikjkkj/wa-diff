__d(
  "WAWebHeifRenderingItems",
  [
    "WAWebHeifItems",
    "WAWebHeifParserTypes",
    "WAWebHeifProperties",
    "WAWebHeifReader",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
        "urn:mpeg:mpegB:cicp:systems:auxiliary:alpha",
        "urn:mpeg:hevc:2015:auxid:1",
      ]),
      s = 256;
    function u(e, t, n) {
      var r,
        a =
          t.type === "grid"
            ? (r = t.references.get("dimg")) != null
              ? r
              : []
            : [];
      (o("WAWebHeifReader").requireHeif(
        a.length <= o("WAWebHeifParserTypes").MAX_TILES,
        "too many grid tiles",
      ),
        o("WAWebHeifReader").requireHeif(
          new Set(a).size === a.length,
          "grid tile references",
        ));
      var i = [t].concat(
          a.map(function (e) {
            return o("WAWebHeifItems").getHeifItem(n, e);
          }),
        ),
        l = new Set(
          i.map(function (e) {
            return e.id;
          }),
        );
      c(e, n, l);
      for (var s of i)
        (o("WAWebHeifReader").requireHeif(
          !s.references.has("auxl") && !s.references.has("prem"),
          "unsupported auxiliary image",
        ),
          o("WAWebHeifProperties").materializeHeifProperties(s));
    }
    function c(t, n, r) {
      for (var a of n.values()) {
        var i,
          l = (i = a.references.get("auxl")) != null ? i : [];
        if (
          l.some(function (e) {
            return r.has(e);
          })
        ) {
          var s = d(t, a);
          o("WAWebHeifReader").requireHeif(
            s != null && !e.has(s),
            "unsupported auxiliary image",
          );
        }
      }
    }
    function d(e, t) {
      var n,
        r =
          (n = t.associations.find(function (e) {
            var t = e.property;
            return t.type === "auxC";
          })) == null
            ? void 0
            : n.property;
      if (r == null) return null;
      for (
        var a = o("WAWebHeifReader").readHeifFullBox(e, r, [0]),
          i = a.reader,
          l = "",
          u = i.number(1);
        u !== 0;
        u = i.number(1)
      )
        (o("WAWebHeifReader").requireHeif(
          l.length < s,
          "auxiliary type length",
        ),
          (l += String.fromCharCode(u)));
      return l;
    }
    l.materializeHeifRenderingItems = u;
  },
  98,
);
