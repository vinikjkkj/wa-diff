__d(
  "getWAWebBizAdCreationCombinedValidationNotices",
  ["objectEntries"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.reduce(function (e, t) {
        return (
          r("objectEntries")(t).forEach(function (t) {
            var n,
              r = t[0],
              o = t[1],
              a = (n = e[r]) != null ? n : [];
            e[r] = [].concat(a, o);
          }),
          e
        );
      }, {});
    }
    l.default = e;
  },
  98,
);
