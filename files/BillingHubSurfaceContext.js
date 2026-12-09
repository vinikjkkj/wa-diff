__d(
  "BillingHubSurfaceContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = u.useMemo,
      p = c({ assetID: null, businessID: null, route: null, surface: null });
    function _() {
      return d(p);
    }
    function f(e) {
      var t = e.children,
        n = e.assetID,
        r = e.businessID,
        o = e.route,
        a = e.surface,
        i = m(
          function () {
            return { assetID: n, businessID: r, route: o, surface: a };
          },
          [n, r, o, a],
        );
      return s.jsx(p.Provider, { value: i, children: t });
    }
    ((f.displayName = f.name + " [from " + i.id + "]"),
      (l.useBillingHubSurfaceContext = _),
      (l.BillingHubSurfaceContextProvider = f));
  },
  98,
);
