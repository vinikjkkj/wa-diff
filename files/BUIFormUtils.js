__d(
  "BUIFormUtils",
  ["BUIPrivateInputIconSelectors", "BUIThreeStateCheckboxEnum"],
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
    function s(e) {
      switch (e) {
        case r("BUIThreeStateCheckboxEnum").CHECKED:
          return !0;
        case r("BUIThreeStateCheckboxEnum").PARTIAL:
          return "indeterminate";
        default:
          return !1;
      }
    }
    function u(e, t, n) {
      if (e) return "error";
      if (t) return "warning";
      if (n === !0) return "validated";
    }
    ((l.getIconSrc = e), (l.mapCheckboxState = s), (l.getInputState = u));
  },
  98,
);
