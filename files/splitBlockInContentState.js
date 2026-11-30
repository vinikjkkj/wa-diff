__d(
  "splitBlockInContentState",
  [
    "invariant",
    "ContentBlockNode",
    "generateRandomKey",
    "immutable",
    "modifyBlockForContentState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("immutable").List,
      s = n("immutable").Map,
      u = function (t, n, r) {
        if (!(t == null || t === "")) {
          var e = n.get(t);
          e && n.set(t, r(e));
        }
      },
      c = function (n, r, o) {
        return n.withMutations(function (t) {
          var n = r.getKey(),
            a = o.getKey();
          (u(r.getParentKey(), t, function (t) {
            var r = t.getChildKeys(),
              o = r.indexOf(n) + 1,
              i = r.toArray();
            return (i.splice(o, 0, a), t.merge({ children: e(i) }));
          }),
            u(r.getNextSiblingKey(), t, function (e) {
              return e.merge({ prevSibling: a });
            }),
            u(n, t, function (e) {
              return e.merge({ nextSibling: a });
            }),
            u(a, t, function (e) {
              return e.merge({ prevSibling: n });
            }));
        });
      },
      d = function (t, r) {
        r.isCollapsed() || l(0, 5004);
        var e = r.getAnchorKey(),
          o = t.getBlockMap(),
          a = o.get(e),
          i = a.getText();
        if (!i) {
          var u = a.getType();
          if (u === "unordered-list-item" || u === "ordered-list-item")
            return n("modifyBlockForContentState")(t, r, function (e) {
              return e.merge({ type: "unstyled", depth: 0 });
            });
        }
        var d = r.getAnchorOffset(),
          m = a.getCharacterList(),
          p = n("generateRandomKey")(),
          _ = a.merge({ text: i.slice(0, d), characterList: m.slice(0, d) }),
          f = _.merge({
            key: p,
            text: i.slice(d),
            characterList: m.slice(d),
            data: s(),
          }),
          g = o.toSeq().takeUntil(function (e) {
            return e === a;
          }),
          h = o
            .toSeq()
            .skipUntil(function (e) {
              return e === a;
            })
            .rest(),
          y = g
            .concat(
              [
                [e, _],
                [p, f],
              ],
              h,
            )
            .toOrderedMap();
        return (
          a instanceof n("ContentBlockNode") &&
            (a.getChildKeys().isEmpty() || l(0, 5005), (y = c(y, _, f))),
          t.merge({
            blockMap: y,
            selectionBefore: r,
            selectionAfter: r.merge({
              anchorKey: p,
              anchorOffset: 0,
              focusKey: p,
              focusOffset: 0,
              isBackward: !1,
            }),
          })
        );
      };
    a.exports = d;
  },
  null,
);
