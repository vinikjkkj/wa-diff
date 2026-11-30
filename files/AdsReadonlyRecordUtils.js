__d(
  "AdsReadonlyRecordUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n = e;
      return n[t];
    }
    function l(t, n) {
      var r = Object.keys(n).some(function (r) {
        return e(t, r) !== e(n, r);
      });
      if (!r) return t;
      var o = babelHelpers.extends({}, t, n);
      return o;
    }
    i.updateReadonly = l;
  },
  66,
);
