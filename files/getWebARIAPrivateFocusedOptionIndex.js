__d(
  "getWebARIAPrivateFocusedOptionIndex",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t, n) {
      return t.getOptions(e).findIndex(function (e) {
        return t.getUniqueID(e) === n;
      });
    }
    i.default = e;
  },
  66,
);
