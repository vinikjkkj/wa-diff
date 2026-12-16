__d(
  "getWAWebBizAdCreationCombinedInlineValidationNotices",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e.reduce(function (e, t) {
        return (
          Object.keys(t).forEach(function (n) {
            var r,
              o,
              a = (r = e[n]) != null ? r : [];
            e[n] = [].concat(a, (o = t[n]) != null ? o : []);
          }),
          e
        );
      }, {});
    }
    i.default = e;
  },
  66,
);
