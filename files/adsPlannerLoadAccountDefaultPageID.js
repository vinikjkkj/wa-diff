__d(
  "adsPlannerLoadAccountDefaultPageID",
  ["AdsDefaultPageDataProvider", "Promise", "promiseStoreGet", "setTimeout"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e3;
    function u(t) {
      return (e || (e = n("Promise")))
        .race([
          r("promiseStoreGet")(
            r("AdsDefaultPageDataProvider").toFluxStore(),
            function () {
              return r("AdsDefaultPageDataProvider")().get(t);
            },
          ).then(function (e) {
            return e.pageID;
          }),
          new e(function (e) {
            return r("setTimeout")(function () {
              return e(null);
            }, s);
          }),
        ])
        .catch(function () {
          return null;
        });
    }
    l.default = u;
  },
  98,
);
