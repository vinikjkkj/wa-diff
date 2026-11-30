__d(
  "insertFragmentIntoContentState",
  [
    "invariant",
    "BlockMapBuilder",
    "ContentBlockNode",
    "immutable",
    "insertIntoList",
    "randomizeBlockMapKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("immutable").List,
      s = function (t, r, o, a, i, l, s) {
        s === void 0 && (s = "REPLACE_WITH_NEW_DATA");
        var e = o.get(i),
          u = e.getText(),
          c = e.getCharacterList(),
          d = i,
          m = l + a.getText().length,
          p = null;
        switch (s) {
          case "MERGE_OLD_DATA_TO_NEW_DATA":
            p = a.getData().merge(e.getData());
            break;
          case "REPLACE_WITH_NEW_DATA":
            p = a.getData();
            break;
        }
        var _ = e.getType();
        u && _ === "unstyled" && (_ = a.getType());
        var f = e.merge({
          text: u.slice(0, l) + a.getText() + u.slice(l),
          characterList: n("insertIntoList")(c, a.getCharacterList(), l),
          type: _,
          data: p,
        });
        return t.merge({
          blockMap: o.set(i, f),
          selectionBefore: r,
          selectionAfter: r.merge({
            anchorKey: d,
            anchorOffset: m,
            focusKey: d,
            focusOffset: m,
            isBackward: !1,
          }),
        });
      },
      u = function (t, n, r) {
        var e = t.getText(),
          o = t.getCharacterList(),
          a = e.slice(0, n),
          i = o.slice(0, n),
          l = r.first();
        return t.merge({
          text: a + l.getText(),
          characterList: i.concat(l.getCharacterList()),
          type: a ? t.getType() : l.getType(),
          data: l.getData(),
        });
      },
      c = function (t, n, r) {
        var e = t.getText(),
          o = t.getCharacterList(),
          a = e.length,
          i = e.slice(n, a),
          l = o.slice(n, a),
          s = r.last();
        return s.merge({
          text: s.getText() + i,
          characterList: s.getCharacterList().concat(l),
          data: s.getData(),
        });
      },
      d = function (t, n) {
        var e = t.getKey(),
          r = t,
          o = [];
        for (n.get(e) && o.push(e); r && r.getNextSiblingKey(); ) {
          var a = r.getNextSiblingKey();
          if (a == null || a === "") break;
          (o.push(a), (r = n.get(a)));
        }
        return o;
      },
      m = function (n, r, o, a) {
        return n.withMutations(function (t) {
          var r = o.getKey(),
            i = a.getKey(),
            l = o.getNextSiblingKey(),
            s = o.getParentKey(),
            u = d(a, n),
            c = u[u.length - 1];
          if (
            (t.get(i)
              ? (t.setIn([r, "nextSibling"], i), t.setIn([i, "prevSibling"], r))
              : (t.setIn([r, "nextSibling"], a.getNextSiblingKey()),
                t.setIn([a.getNextSiblingKey(), "prevSibling"], r)),
            t.setIn([c, "nextSibling"], l),
            l != null && l !== "" && t.setIn([l, "prevSibling"], c),
            u.forEach(function (e) {
              return t.setIn([e, "parent"], s);
            }),
            s != null && s !== "")
          ) {
            var m = n.get(s),
              p = m.getChildKeys(),
              _ = p.indexOf(r),
              f = _ + 1,
              g = p.toArray();
            (g.splice.apply(g, [f, 0].concat(u)),
              t.setIn([s, "children"], e(g)));
          }
        });
      },
      p = function (t, r, o, a, i, l) {
        var e = o.first() instanceof n("ContentBlockNode"),
          s = [],
          d = a.size,
          p = o.get(i),
          _ = a.first(),
          f = a.last(),
          g = f.getLength(),
          h = f.getKey(),
          y = e && (!p.getChildKeys().isEmpty() || !_.getChildKeys().isEmpty());
        o.forEach(function (e, t) {
          if (t !== i) {
            s.push(e);
            return;
          }
          (y ? s.push(e) : s.push(u(e, l, a)),
            a.slice(y ? 0 : 1, d - 1).forEach(function (e) {
              return s.push(e);
            }),
            s.push(c(e, l, a)));
        });
        var C = n("BlockMapBuilder").createFromArray(s);
        return (
          e && (C = m(C, o, p, _)),
          t.merge({
            blockMap: C,
            selectionBefore: r,
            selectionAfter: r.merge({
              anchorKey: h,
              anchorOffset: g,
              focusKey: h,
              focusOffset: g,
              isBackward: !1,
            }),
          })
        );
      },
      _ = function (t, r, o, a) {
        (a === void 0 && (a = "REPLACE_WITH_NEW_DATA"),
          r.isCollapsed() || l(0, 1903));
        var e = t.getBlockMap(),
          i = n("randomizeBlockMapKeys")(o),
          u = r.getStartKey(),
          c = r.getStartOffset(),
          d = e.get(u);
        return (
          d instanceof n("ContentBlockNode") &&
            (d.getChildKeys().isEmpty() || l(0, 1904)),
          i.size === 1 ? s(t, r, e, i.first(), u, c, a) : p(t, r, e, i, u, c)
        );
      };
    a.exports = _;
  },
  null,
);
