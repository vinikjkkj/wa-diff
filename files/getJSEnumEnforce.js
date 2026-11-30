__d(
  "getJSEnumEnforce",
  ["getJSEnumSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = r("getJSEnumSafe")(e, t);
      if (n == null) {
        var o = new Error('Unexpected enum key "' + String(t) + '"');
        throw (o.stack, o);
      }
      return n;
    }
    l.default = e;
  },
  98,
);
