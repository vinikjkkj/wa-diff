__d(
  "BaseTextContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useContext,
      d = u.useMemo,
      m = s.createContext(null);
    function p(e) {
      var t = e.children,
        n = e.nested,
        r = d(
          function () {
            return { nested: n };
          },
          [n],
        );
      return s.jsx(m.Provider, { value: r, children: t });
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _() {
      return c(m);
    }
    ((l.BaseTextContextProvider = p), (l.useBaseTextContext = _));
  },
  98,
);
