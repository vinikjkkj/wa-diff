__d(
  "AdsAdditionalOptionsIsDefaultUtil",
  ["AdsBulkValueUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      if (o("AdsBulkValueUtils").isMixedValue(e)) return !1;
      var r = o("AdsBulkValueUtils").getUniformValue(e);
      return r == t || (n != null && r != null && n(r, t));
    }
    l.getIsDefault = e;
  },
  98,
);
