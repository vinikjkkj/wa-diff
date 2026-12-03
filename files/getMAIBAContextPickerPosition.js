__d(
  "getMAIBAContextPickerPosition",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 400;
    function l(t, n) {
      var r = t.spaceAbove,
        o = t.spaceBelow;
      return n && r != null && o != null && r > o && o < e ? "above" : "below";
    }
    i.default = l;
  },
  66,
);
