__d(
  "getMAIBAContextPickerListMaxHeight",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 280,
      l = 56,
      s = 16;
    function u(t, n, r) {
      var o = n === "above" ? t.spaceAbove : t.spaceBelow;
      return o == null ? e : Math.max(l, Math.min(e, o - s - r));
    }
    i.default = u;
  },
  66,
);
