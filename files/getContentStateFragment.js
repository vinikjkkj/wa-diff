__d(
  "getContentStateFragment",
  ["randomizeBlockMapKeys", "removeEntitiesAtEdges"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = function (t, r) {
      var e = r.getStartKey(),
        o = r.getStartOffset(),
        a = r.getEndKey(),
        i = r.getEndOffset(),
        l = n("removeEntitiesAtEdges")(t, r),
        s = l.getBlockMap(),
        u = s.keySeq(),
        c = u.indexOf(e),
        d = u.indexOf(a) + 1;
      return n("randomizeBlockMapKeys")(
        s.slice(c, d).map(function (t, n) {
          var r = t.getText(),
            l = t.getCharacterList();
          return e === a
            ? t.merge({ text: r.slice(o, i), characterList: l.slice(o, i) })
            : n === e
              ? t.merge({ text: r.slice(o), characterList: l.slice(o) })
              : n === a
                ? t.merge({ text: r.slice(0, i), characterList: l.slice(0, i) })
                : t;
        }),
      );
    };
    a.exports = e;
  },
  null,
);
