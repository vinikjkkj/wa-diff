__d(
  "adsCreateQueryFetcherSelector_EXPERIMENTAL",
  [
    "invariant",
    "adsCreateRelayStore",
    "adsCreateStoreThunkSelector",
    "memoizeByReference",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = function (t) {
        var e = r("adsCreateRelayStore")(t);
        return r("adsCreateStoreThunkSelector")(e, function (n, r) {
          return (n === t || s(0, 180477), e.get(r));
        });
      },
      u = r("memoizeByReference")(e);
    l.default = u;
  },
  98,
);
