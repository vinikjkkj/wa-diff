__d(
  "MAIBARenderedEntityTypesContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = u.useMemo,
      p = c(null);
    function _(e) {
      var t = e.children,
        n = e.renderedEntityTypes,
        r = n == null ? null : JSON.stringify(n),
        o = m(
          function () {
            if (r == null) return null;
            var e = JSON.parse(r);
            return new Set(
              Array.isArray(e)
                ? e.filter(function (e) {
                    return typeof e == "string";
                  })
                : [],
            );
          },
          [r],
        );
      return s.jsx(p.Provider, { value: o, children: t });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f() {
      return d(p);
    }
    ((l.MAIBARenderedEntityTypesContextProvider = _),
      (l.useMAIBARenderedEntityTypes = f));
  },
  98,
);
