__d(
  "applyEntityToContentState",
  ["applyEntityToContentBlock", "immutable"],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, r) {
      var o = e.getBlockMap(),
        a = t.getStartKey(),
        i = t.getStartOffset(),
        l = t.getEndKey(),
        s = t.getEndOffset(),
        u = o
          .skipUntil(function (e, t) {
            return t === a;
          })
          .takeUntil(function (e, t) {
            return t === l;
          })
          .toOrderedMap()
          .merge(n("immutable").OrderedMap([[l, o.get(l)]]))
          .map(function (e, t) {
            var o = t === a ? i : 0,
              u = t === l ? s : e.getLength();
            return n("applyEntityToContentBlock")(e, o, u, r);
          });
      return e.merge({
        blockMap: o.merge(u),
        selectionBefore: t,
        selectionAfter: t,
      });
    }
    a.exports = e;
  },
  null,
);
