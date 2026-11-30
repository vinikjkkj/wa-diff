__d(
  "setByPath",
  ["invariant"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n) {
      for (var r = e, o = 0; o < t.length; o++) {
        var a = t[o];
        if (o === t.length - 1) {
          r[a] = n;
          return;
        }
        (Object.prototype.hasOwnProperty.call(r, a)
          ? r[a] == null
            ? (r[a] = {})
            : Array.isArray(r[a]) ||
              {}.toString.call(r[a]) === "[object Object]" ||
              s(0, 1041, r[a])
          : (r[a] = {}),
          (r = r[a]));
      }
    }
    l.default = e;
  },
  98,
);
