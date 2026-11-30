__d(
  "withAdsCometPlaceholder",
  ["CometPlaceholder.react", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e, t, n) {
      return function (o) {
        return s.jsx(r("CometPlaceholder.react"), {
          fallback: e,
          name: n,
          children: s.jsx(t, babelHelpers.extends({}, o)),
        });
      };
    }
    l.default = u;
  },
  98,
);
