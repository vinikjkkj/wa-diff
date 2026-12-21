__d(
  "WDSMenuContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).createContext,
      u = s({ isClosing: !1, position: "below", align: "start" }),
      c = s({ exitSubmenu: function () {} }),
      d = s({ repositionSubmenu: function () {} });
    ((l.WDSMenuAnimationContext = u),
      (l.WDSMenuSubmenuNavigationContext = c),
      (l.WDSMenuSubmenuRepositionContext = d));
  },
  98,
);
