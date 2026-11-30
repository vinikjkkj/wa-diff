__d(
  "AdsBootloaderUtil",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = null;
      return (
        e(function (e) {
          t = e;
        }),
        function (n, r) {
          return t != null ? n(t) : r;
        }
      );
    }
    i.buildLazyStoreGetter = e;
  },
  66,
);
