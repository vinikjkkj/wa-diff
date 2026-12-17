__d(
  "wdsListItemShowsPopupArrow",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t;
      if (e == null) return !1;
      var n =
        (t = e.indicator) != null ? t : e.type === "dialog" ? "none" : "arrow";
      return n === "arrow";
    }
    i.default = e;
  },
  66,
);
