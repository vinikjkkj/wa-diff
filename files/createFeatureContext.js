__d(
  "createFeatureContext",
  ["emptyFunction", "react", "shallowEqual", "uniqueID", "useUniqueID"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useCallback,
      d = u.useContext,
      m = u.useLayoutEffect,
      p = u.useMemo,
      _ = u.useReducer,
      f = u.useRef;
    function g() {
      var e = s.createContext({
        getFeature: function () {
          return [];
        },
        pushFeatures: function () {
          return r("emptyFunction");
        },
      });
      function t(e, t) {
        var n = t.features,
          r = t.id,
          o = t.remove,
          a = new Map(e);
        for (var i of Object.entries(n)) {
          var l = i[0],
            s = i[1],
            u = new Map(a.get(l));
          (o === !0 ? u.delete(r) : u.set(r, s), a.set(l, u));
        }
        return a;
      }
      function n(e) {
        return e == null
          ? new Map()
          : Object.entries(e).reduce(function (e, t) {
              var n = t[0],
                o = t[1];
              return e.set(
                n,
                new Map(
                  o.map(function (e) {
                    return [r("uniqueID")(), e];
                  }),
                ),
              );
            }, new Map());
      }
      function o(r) {
        var o = _(t, n(r.initialValue)),
          a = o[0],
          i = o[1],
          l = c(
            function (e) {
              return Array.from(new Map(a.get(e)).values());
            },
            [a],
          ),
          u = c(function (e, t) {
            return (
              i({ id: e, features: t, remove: !1 }),
              function () {
                return i({ id: e, features: t, remove: !0 });
              }
            );
          }, []),
          d = p(
            function () {
              return { getFeature: l, pushFeatures: u };
            },
            [l, u],
          );
        return s.jsx(e.Provider, { value: d, children: r.children });
      }
      o.displayName = o.name + " [from " + i.id + "]";
      function a(t) {
        var n = r("useUniqueID")(),
          o = d(e),
          a = o.getFeature,
          i = o.pushFeatures,
          l = f(),
          s = p(
            function () {
              return r("shallowEqual")(t, l.current) ? l.current : t;
            },
            [t],
          );
        return (
          m(
            function () {
              l.current = s;
            },
            [s],
          ),
          m(
            function () {
              if (s) return i(n, s);
            },
            [n, s, i],
          ),
          a
        );
      }
      function l(e) {
        var t = a(e.value);
        return e.children(t);
      }
      l.displayName = l.name + " [from " + i.id + "]";
      function u(e) {
        return (a(e.value), null);
      }
      return (
        (u.displayName = u.name + " [from " + i.id + "]"),
        { Consumer: l, Provider: o, Push: u, useFeatureContext: a }
      );
    }
    l.default = g;
  },
  98,
);
