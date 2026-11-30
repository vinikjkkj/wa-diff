__d(
  "modifyBlockForContentState",
  ["immutable"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("immutable").Map;
    function l(t, n, r) {
      var o = n.getStartKey(),
        a = n.getEndKey(),
        i = t.getBlockMap(),
        l = i
          .toSeq()
          .skipUntil(function (e, t) {
            return t === o;
          })
          .takeUntil(function (e, t) {
            return t === a;
          })
          .concat(e([[a, i.get(a)]]))
          .map(r);
      return t.merge({
        blockMap: i.merge(l),
        selectionBefore: n,
        selectionAfter: n,
      });
    }
    a.exports = l;
  },
  null,
);
