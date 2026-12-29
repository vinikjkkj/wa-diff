__d(
  "GeoPrivateSidebarNavigationThemeProvider",
  [
    "GeoPrivateSidebarNavigationThemeResetContext",
    "GeoPrivateThemeContext",
    "cr:1958",
    "createGeoPrivateSidebarNavigationDarkTheme",
    "react",
    "useGeoPrivateIsNextTheme",
    "useGeoTheme",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useContext,
      d = u.useMemo;
    function m(e) {
      var t = e.children,
        n = c(r("GeoPrivateSidebarNavigationThemeResetContext"));
      return n == null
        ? t
        : s.jsx(r("GeoPrivateThemeContext").Provider, {
            value: n,
            children: t,
          });
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e) {
      var t = e.children,
        o = e.variant,
        a = r("useGeoTheme")(),
        i = r("useGeoPrivateIsNextTheme")(),
        l = d(
          function () {
            return o === "flat" && i && n("cr:1958") != null
              ? n("cr:1958")(a)
              : o === "dark"
                ? r("createGeoPrivateSidebarNavigationDarkTheme")(a)
                : a;
          },
          [i, a, o],
        );
      return s.jsx(r("GeoPrivateSidebarNavigationThemeResetContext").Provider, {
        value: a,
        children: s.jsx(r("GeoPrivateThemeContext").Provider, {
          value: l,
          children: t,
        }),
      });
    }
    ((p.displayName = p.name + " [from " + i.id + "]"),
      (l.GeoPrivateSidebarNavigationThemeResetProvider = m),
      (l.GeoPrivateSidebarNavigationThemeProvider = p));
  },
  98,
);
