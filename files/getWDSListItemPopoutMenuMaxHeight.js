__d(
  "getWDSListItemPopoutMenuMaxHeight",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 8,
      l = 120;
    function s(t, n) {
      var r = Math.max(l, n - 2 * e);
      return Math.min(t != null ? t : r, r);
    }
    i.default = s;
  },
  66,
);
