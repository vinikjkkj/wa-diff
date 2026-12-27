__d(
  "CheckIsGraphQLGeneralErrorUtils",
  ["errorCode"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t,
        n,
        r = (t = e.source) == null ? void 0 : t.code,
        o = (n = e.source) == null ? void 0 : n.description;
      return o == null || o === "" || r === 1675030;
    }
    l.CheckIsGraphQLGeneralError = e;
  },
  98,
);
