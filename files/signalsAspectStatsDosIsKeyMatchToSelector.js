__d(
  "signalsAspectStatsDosIsKeyMatchToSelector",
  ["invariant"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "__ANY_VALUE__";
    function u(t, n, r) {
      return Object.keys(r).every(function (o) {
        var a = n.indexOf(o);
        return (a !== -1 || s(0, 21983, o, n), r[o] === e || t[a] === r[o]);
      });
    }
    ((u.ANY_VALUE = e), (l.default = u));
  },
  98,
);
