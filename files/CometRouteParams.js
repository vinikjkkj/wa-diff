__d(
  "CometRouteParams",
  ["CometRouteURL", "useCurrentRoute"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      "use no memo";
      var e = r("useCurrentRoute")();
      if (e != null) return e.params;
      var t;
      return (t = o("CometRouteURL").getWindowURLParams()) != null ? t : {};
    }
    function s(t) {
      return t(e());
    }
    ((l.useRouteParams = e), (l.useCometRefinedRouteParams = s));
  },
  98,
);
