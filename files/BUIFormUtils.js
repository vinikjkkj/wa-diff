__d(
  "BUIFormUtils",
  ["BUIPrivateInputIconSelectors"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      if (t) return t;
      var r =
        n === !0
          ? o("BUIPrivateInputIconSelectors").geoSelector
          : o("BUIPrivateInputIconSelectors").classicSelector;
      return r(e);
    }
    function s(e, t, n) {
      if (e) return "error";
      if (t) return "warning";
      if (n === !0) return "validated";
    }
    ((l.getIconSrc = e), (l.getInputState = s));
  },
  98,
);
