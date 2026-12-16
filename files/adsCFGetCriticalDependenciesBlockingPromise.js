__d(
  "adsCFGetCriticalDependenciesBlockingPromise",
  ["Promise", "adsStorePromiseAsyncGetForSyncStore", "setTimeout"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 1e4;
    function u(t) {
      return (
        t(),
        new (e || (e = n("Promise")))(function (e) {
          return r("setTimeout")(e);
        }).then(function () {
          return r("adsStorePromiseAsyncGetForSyncStore")(
            t.getStores(),
            t,
            function (e) {
              return !e.isLoading();
            },
            void 0,
            { timeout: s },
          );
        })
      );
    }
    l.default = u;
  },
  98,
);
