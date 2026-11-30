__d(
  "groupArrayAsMap",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n = new Map();
      return (
        e.forEach(function (r, o) {
          var a = t(r, o, e),
            i = n.get(a) || [];
          (i.push(r), n.set(a, i));
        }),
        n
      );
    }
    i.default = e;
  },
  66,
);
