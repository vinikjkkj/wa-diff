__d(
  "groupArray",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n = {};
      return (
        e.forEach(function (r, o) {
          var a = t(r, o, e);
          (n[a] || (n[a] = []), n[a].push(r));
        }),
        n
      );
    }
    i.default = e;
  },
  66,
);
