__d(
  "CometTahoeCustomVideoAreaContext",
  ["emptyFunction", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useMemo,
      d = u.useState,
      m = s.createContext({
        customVideoAreaHidden: !0,
        setCustomVideoAreaHidden: r("emptyFunction"),
      });
    function p(e) {
      var t = e.children,
        n = d(!0),
        r = n[0],
        o = n[1],
        a = c(
          function () {
            return { customVideoAreaHidden: r, setCustomVideoAreaHidden: o };
          },
          [r, o],
        );
      return s.jsx(m.Provider, { value: a, children: t });
    }
    ((p.displayName = p.name + " [from " + i.id + "]"),
      (l.CometTahoeCustomVideoAreaContext = m),
      (l.CometTahoeCustomVideoAreaContextProvider = p));
  },
  98,
);
