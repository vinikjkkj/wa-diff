__d(
  "GeoInvertedThemeProvider",
  ["GeoPrivateInvertThemeContext", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.children,
        n = e.isEnabled,
        o = n === void 0 ? !1 : n;
      return s.jsx(r("GeoPrivateInvertThemeContext").Provider, {
        value: o,
        children: t,
      });
    }
    ((u.displayName = u.name + " [from " + i.id + "]"),
      (l.GeoInvertedThemeProvider = u));
  },
  98,
);
