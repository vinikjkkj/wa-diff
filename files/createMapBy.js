__d(
  "createMapBy",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n = new Map();
      if (Array.isArray(e))
        for (var r = 0; r < e.length; r++) {
          var o = e[r],
            a = t(o, r, e);
          n.set(a, o);
        }
      else {
        var i = 0;
        for (var l of e) {
          var s = t(l, i, e);
          (n.set(s, l), ++i);
        }
      }
      return n;
    }
    i.default = e;
  },
  66,
);
