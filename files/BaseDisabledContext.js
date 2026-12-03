__d(
  "BaseDisabledContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useContext,
      c = s.createContext(void 0);
    function d(e) {
      var t = e.children,
        n = e.disabled;
      return s.jsx(c.Provider, { value: n, children: t });
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m() {
      return u(c);
    }
    ((l.BaseDisabledContextProvider = d), (l.useBaseDisabledContext = m));
  },
  98,
);
