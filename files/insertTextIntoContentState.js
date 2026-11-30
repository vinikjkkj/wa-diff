__d(
  "insertTextIntoContentState",
  ["invariant", "immutable", "insertIntoList"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("immutable").Repeat;
    function s(t, r, o, a) {
      r.isCollapsed() || l(0, 2659);
      var i = null;
      if ((o != null && (i = o.length), i == null || i === 0)) return t;
      var s = t.getBlockMap(),
        u = r.getStartKey(),
        c = r.getStartOffset(),
        d = s.get(u),
        m = d.getText(),
        p = d.merge({
          text: m.slice(0, c) + o + m.slice(c, d.getLength()),
          characterList: n("insertIntoList")(
            d.getCharacterList(),
            e(a, i).toList(),
            c,
          ),
        }),
        _ = c + i;
      return t.merge({
        blockMap: s.set(u, p),
        selectionAfter: r.merge({ anchorOffset: _, focusOffset: _ }),
      });
    }
    a.exports = s;
  },
  null,
);
