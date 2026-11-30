__d(
  "removeEntitiesAtEdges",
  ["invariant", "CharacterMetadata", "findRangesImmutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = e.getBlockMap(),
        r = {},
        o = t.getStartKey(),
        a = t.getStartOffset(),
        i = n.get(o),
        l = u(e, i, a);
      l !== i && (r[o] = l);
      var s = t.getEndKey(),
        c = t.getEndOffset(),
        d = n.get(s);
      o === s && (d = l);
      var m = u(e, d, c);
      return (
        m !== d && (r[s] = m),
        Object.keys(r).length
          ? e.merge({ blockMap: n.merge(r), selectionAfter: t })
          : e.setSelectionAfter(t)
      );
    }
    function s(e, t, r) {
      var o;
      return (
        n("findRangesImmutable")(
          e,
          function (e, t) {
            return e.getEntity() === t.getEntity();
          },
          function (e) {
            return e.getEntity() === t;
          },
          function (e, t) {
            e <= r && t >= r && (o = { start: e, end: t });
          },
        ),
        typeof o == "object" || l(0, 6015),
        o
      );
    }
    function u(e, t, r) {
      var o = t.getCharacterList(),
        a = r > 0 ? o.get(r - 1) : void 0,
        i = r < o.count() ? o.get(r) : void 0,
        l = a ? a.getEntity() : void 0,
        u = i ? i.getEntity() : void 0;
      if (u != null && u !== "" && u === l) {
        var c = e.getEntity(u);
        if (c.getMutability() !== "MUTABLE") {
          for (var d = s(o, u, r), m = d.end, p = d.start, _; p < m; )
            ((_ = o.get(p)),
              (o = o.set(p, n("CharacterMetadata").applyEntity(_, null))),
              p++);
          return t.set("characterList", o);
        }
      }
      return t;
    }
    a.exports = e;
  },
  null,
);
