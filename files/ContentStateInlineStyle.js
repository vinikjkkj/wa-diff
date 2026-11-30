__d(
  "ContentStateInlineStyle",
  ["CharacterMetadata", "immutable"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      add: function (t, n, r) {
        return l(t, n, r, !0);
      },
      remove: function (t, n, r) {
        return l(t, n, r, !1);
      },
    };
    function l(e, t, r, o) {
      var a = e.getBlockMap(),
        i = t.getStartKey(),
        l = t.getStartOffset(),
        s = t.getEndKey(),
        u = t.getEndOffset(),
        c = a
          .skipUntil(function (e, t) {
            return t === i;
          })
          .takeUntil(function (e, t) {
            return t === s;
          })
          .concat(n("immutable").Map([[s, a.get(s)]]))
          .map(function (e, t) {
            var a, c;
            i === s
              ? ((a = l), (c = u))
              : ((a = t === i ? l : 0), (c = t === s ? u : e.getLength()));
            for (var d = e.getCharacterList(), m; a < c; )
              ((m = d.get(a)),
                (d = d.set(
                  a,
                  o
                    ? n("CharacterMetadata").applyStyle(m, r)
                    : n("CharacterMetadata").removeStyle(m, r),
                )),
                a++);
            return e.set("characterList", d);
          });
      return e.merge({
        blockMap: a.merge(c),
        selectionBefore: t,
        selectionAfter: t,
      });
    }
    a.exports = e;
  },
  null,
);
