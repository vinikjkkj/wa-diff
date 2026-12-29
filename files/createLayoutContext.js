__d(
  "createLayoutContext",
  ["compareDOMOrder", "emptyFunction", "react", "useRefEffect"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useContext,
      d = u.useImperativeHandle,
      m = u.useMemo,
      p = u.useReducer,
      _ = u.useRef;
    function f(e) {
      var t = {
          getLayout: function () {
            return e;
          },
          dispatch: r("emptyFunction"),
          nodes: new Map(),
          values: [],
        },
        n = s.createContext(t);
      function o(e) {
        var t = e.children,
          r = e.imperativeRef,
          o = e.value,
          a = y(),
          i = a[0],
          l = a[1],
          u = a[2];
        d(
          r,
          function () {
            return {
              forceUpdate: function () {
                return u();
              },
            };
          },
          [u],
        );
        var c = m(
          function () {
            return { getLayout: o, dispatch: u, nodes: i, values: l };
          },
          [u, i, o, l],
        );
        return s.jsx(n.Provider, { value: c, children: t });
      }
      o.displayName = o.name + " [from " + i.id + "]";
      function a(e) {
        return s.jsx(n.Provider, babelHelpers.extends({ value: t }, e));
      }
      a.displayName = a.name + " [from " + i.id + "]";
      function l(t) {
        var o = _(null),
          a = c(n),
          i = a.dispatch,
          l = a.getLayout,
          s = a.nodes,
          u = a.values,
          d = m(
            function () {
              var t = o.current && s.get(o.current),
                n = s.size;
              return t != null
                ? l({
                    isFirst: t === 0,
                    isLast: t >= 0 && t === n - 1,
                    index: t,
                    total: n,
                    values: u,
                    nodes: s,
                  })
                : e;
            },
            [l, s, u],
          ),
          p = r("useRefEffect")(
            function (e) {
              return (
                (o.current = e),
                i({ add: e, value: t }),
                function () {
                  ((o.current = null), i({ remove: e }));
                }
              );
            },
            [i, t],
          );
        return [d, p];
      }
      function u(e) {
        var t = l(e.value),
          n = t[0],
          r = t[1];
        return e.children(n, r);
      }
      return (
        (u.displayName = u.name + " [from " + i.id + "]"),
        {
          Provider: o,
          Consumer: u,
          Resetter: a,
          useLayoutContext: l,
          _context: n,
        }
      );
    }
    function g(e, t) {
      var n = e.node,
        o = t.node;
      return r("compareDOMOrder")(n, o);
    }
    function h(e, t) {
      var n = Array.from(e);
      return (
        t != null &&
          (t.remove &&
            (n = e.filter(function (e) {
              var n = e.node;
              return n !== t.remove;
            })),
          t.add &&
            (n = n
              .filter(function (e) {
                var n = e.node;
                return n !== t.add;
              })
              .concat({ node: t.add, value: t.value }))),
        n.sort(g)
      );
    }
    function y() {
      var e = p(h, []),
        t = e[0],
        n = e[1],
        r = m(
          function () {
            var e = new Map(),
              n = [];
            return (
              t.forEach(function (t, r) {
                var o = t.node,
                  a = t.value;
                (e.set(o, r), n.push(a));
              }),
              { nodes: e, values: n }
            );
          },
          [t],
        ),
        o = r.nodes,
        a = r.values;
      return [o, a, n];
    }
    l.default = f;
  },
  98,
);
