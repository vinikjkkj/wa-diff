__d(
  "BlockTree",
  ["findRangesImmutable", "getOwnObjectValues", "immutable"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["leaves"],
      l = n("immutable").List,
      s = n("immutable").Record,
      u = n("immutable").Repeat,
      c = function () {
        return !0;
      },
      d = { start: null, end: null },
      m = s(d),
      p = { start: null, end: null, decoratorKey: null, leaves: null },
      _ = s(p),
      f = {
        generate: function (t, r, o) {
          var e = r.getLength();
          if (!e)
            return l.of(
              new _({
                start: 0,
                end: 0,
                decoratorKey: null,
                leaves: l.of(new m({ start: 0, end: 0 })),
              }),
            );
          var a = [],
            i = o ? o.getDecorations(r, t) : l(u(null, e)),
            s = r.getCharacterList();
          return (
            n("findRangesImmutable")(i, h, c, function (e, t) {
              a.push(
                new _({
                  start: e,
                  end: t,
                  decoratorKey: i.get(e),
                  leaves: g(s.slice(e, t).toList(), e),
                }),
              );
            }),
            l(a)
          );
        },
        fromJS: function (r) {
          var t = r.leaves,
            o = babelHelpers.objectWithoutPropertiesLoose(r, e);
          return new _(
            babelHelpers.extends({}, o, {
              leaves:
                t != null
                  ? l(Array.isArray(t) ? t : n("getOwnObjectValues")(t)).map(
                      function (e) {
                        return m(e);
                      },
                    )
                  : null,
            }),
          );
        },
      };
    function g(e, t) {
      var r = [],
        o = e
          .map(function (e) {
            return e.getStyle();
          })
          .toList();
      return (
        n("findRangesImmutable")(o, h, c, function (e, n) {
          r.push(new m({ start: e + t, end: n + t }));
        }),
        l(r)
      );
    }
    function h(e, t) {
      return e === t;
    }
    a.exports = f;
  },
  null,
);
