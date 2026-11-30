__d(
  "removeRangeFromContentState",
  ["ContentBlockNode", "getNextDelimiterBlockKey", "immutable"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("immutable").List,
      l = n("immutable").Map,
      s = function (t, n, r) {
        if (!(t == null || t === "")) {
          var e = n.get(t);
          e && n.set(t, r(e));
        }
      },
      u = function (t, n) {
        var e = [];
        if (t == null || t === "") return e;
        for (var r = n.get(t); r && r.getParentKey(); ) {
          var o = r.getParentKey();
          (o != null && o !== "" && e.push(o),
            (r = o != null && o !== "" ? n.get(o) : null));
        }
        return e;
      },
      c = function (t, r) {
        var e = [];
        if (!t) return e;
        for (
          var o = n("getNextDelimiterBlockKey")(t, r);
          o != null && o !== "" && r.get(o);
        ) {
          var a = r.get(o);
          (e.push(o),
            (o =
              a != null && a.getParentKey()
                ? n("getNextDelimiterBlockKey")(a, r)
                : null));
        }
        return e;
      },
      d = function (t, n, r) {
        if (!t) return null;
        for (
          var e = r.get(t.getKey()).getNextSiblingKey();
          e != null && e !== "" && !n.get(e);
        )
          e = r.get(e).getNextSiblingKey() || null;
        return e;
      },
      m = function (t, n, r) {
        if (!t) return null;
        for (
          var e = r.get(t.getKey()).getPrevSiblingKey();
          e != null && e !== "" && !n.get(e);
        )
          e = r.get(e).getPrevSiblingKey() || null;
        return e;
      },
      p = function (t, n, r, o) {
        return t.withMutations(function (e) {
          if (
            (s(n.getKey(), e, function (t) {
              return t.merge({
                nextSibling: d(t, e, o),
                prevSibling: m(t, e, o),
              });
            }),
            s(r.getKey(), e, function (t) {
              return t.merge({
                nextSibling: d(t, e, o),
                prevSibling: m(t, e, o),
              });
            }),
            u(n.getKey(), o).forEach(function (t) {
              return s(t, e, function (t) {
                return t.merge({
                  children: t.getChildKeys().filter(function (t) {
                    return e.get(t);
                  }),
                  nextSibling: d(t, e, o),
                  prevSibling: m(t, e, o),
                });
              });
            }),
            s(n.getNextSiblingKey(), e, function (e) {
              return e.merge({ prevSibling: n.getPrevSiblingKey() });
            }),
            s(n.getPrevSiblingKey(), e, function (t) {
              return t.merge({ nextSibling: d(t, e, o) });
            }),
            s(r.getNextSiblingKey(), e, function (t) {
              return t.merge({ prevSibling: m(t, e, o) });
            }),
            s(r.getPrevSiblingKey(), e, function (e) {
              return e.merge({ nextSibling: r.getNextSiblingKey() });
            }),
            u(r.getKey(), o).forEach(function (t) {
              s(t, e, function (t) {
                return t.merge({
                  children: t.getChildKeys().filter(function (t) {
                    return e.get(t);
                  }),
                  nextSibling: d(t, e, o),
                  prevSibling: m(t, e, o),
                });
              });
            }),
            c(r, o).forEach(function (t) {
              return s(t, e, function (t) {
                return t.merge({
                  nextSibling: d(t, e, o),
                  prevSibling: m(t, e, o),
                });
              });
            }),
            t.get(n.getKey()) == null &&
              t.get(r.getKey()) != null &&
              r.getParentKey() === n.getKey() &&
              r.getPrevSiblingKey() == null)
          ) {
            var a = n.getPrevSiblingKey();
            (s(r.getKey(), e, function (e) {
              return e.merge({ prevSibling: a });
            }),
              s(a, e, function (e) {
                return e.merge({ nextSibling: r.getKey() });
              }));
            var i = a != null && a !== "" ? t.get(a) : null,
              l = i ? i.getParentKey() : null;
            if (
              (n.getChildKeys().forEach(function (t) {
                s(t, e, function (e) {
                  return e.merge({ parent: l });
                });
              }),
              l != null)
            ) {
              var p = t.get(l);
              s(l, e, function (e) {
                return e.merge({
                  children: p.getChildKeys().concat(n.getChildKeys()),
                });
              });
            }
            s(
              n.getChildKeys().find(function (e) {
                var n = t.get(e);
                return n.getNextSiblingKey() === null;
              }),
              e,
              function (e) {
                return e.merge({ nextSibling: n.getNextSiblingKey() });
              },
            );
          }
        });
      },
      _ = function (t, r) {
        if (r.isCollapsed()) return t;
        var e = t.getBlockMap(),
          o = r.getStartKey(),
          a = r.getStartOffset(),
          i = r.getEndKey(),
          s = r.getEndOffset(),
          c = e.get(o),
          d = e.get(i),
          m = c instanceof n("ContentBlockNode"),
          _ = [];
        if (m) {
          var g = d.getChildKeys(),
            h = u(i, e);
          (d.getNextSiblingKey() && (_ = _.concat(h)),
            g.isEmpty() || (_ = _.concat(h.concat([i]))),
            (_ = _.concat(u(n("getNextDelimiterBlockKey")(d, e), e))));
        }
        var y;
        c === d
          ? (y = f(c.getCharacterList(), a, s))
          : (y = c
              .getCharacterList()
              .slice(0, a)
              .concat(d.getCharacterList().slice(s)));
        var C = c.merge({
            text: c.getText().slice(0, a) + d.getText().slice(s),
            characterList: y,
          }),
          b =
            m &&
            a === 0 &&
            s === 0 &&
            d.getParentKey() === o &&
            d.getPrevSiblingKey() == null,
          v = b
            ? l([[o, null]])
            : e
                .toSeq()
                .skipUntil(function (e, t) {
                  return t === o;
                })
                .takeUntil(function (e, t) {
                  return t === i;
                })
                .filter(function (e, t) {
                  return _.indexOf(t) === -1;
                })
                .concat(l([[i, null]]))
                .map(function (e, t) {
                  return t === o ? C : null;
                }),
          S = e.merge(v).filter(function (e) {
            return !!e;
          });
        return (
          m && c !== d && (S = p(S, c, d, e)),
          t.merge({
            blockMap: S,
            selectionBefore: r,
            selectionAfter: r.merge({
              anchorKey: o,
              anchorOffset: a,
              focusKey: o,
              focusOffset: a,
              isBackward: !1,
            }),
          })
        );
      },
      f = function (t, n, r) {
        var e = t,
          o = n,
          a = r;
        if (o === 0) for (; o < a; ) ((e = e.shift()), o++);
        else if (a === e.count()) for (; a > o; ) ((e = e.pop()), a--);
        else {
          var i = e.slice(0, o),
            l = e.slice(a);
          e = i.concat(l).toList();
        }
        return e;
      };
    a.exports = _;
  },
  null,
);
