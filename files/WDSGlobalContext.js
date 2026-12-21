__d(
  "WDSGlobalContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e || (e = o("react"))).createContext,
      u = 150,
      c = s({
        currentOpenMenus: new Map(),
        registerMenu: function () {},
        unregisterMenu: function () {},
        closeAllMenus: function () {},
      });
    ((l.MENU_EXIT_ANIMATION_DURATION = u), (l.WDSContext = c));
  },
  98,
);
