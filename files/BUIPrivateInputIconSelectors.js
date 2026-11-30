__d(
  "BUIPrivateInputIconSelectors",
  ["ix"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        error: s("489535"),
        warning: s("480790"),
        validated: s("506111"),
      },
      u = {
        error: s("1207963"),
        warning: s("1208628"),
        validated: s("1208638"),
      };
    function c(e) {
      switch (e) {
        case "error":
          return u.error;
        case "warning":
          return u.warning;
        case "validated":
          return u.validated;
        default:
          return null;
      }
    }
    function d(t) {
      switch (t) {
        case "error":
          return e.error;
        case "warning":
          return e.warning;
        case "validated":
          return e.validated;
        default:
          return null;
      }
    }
    ((l.geoSelector = c), (l.classicSelector = d));
  },
  98,
);
