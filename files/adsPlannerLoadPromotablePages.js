__d(
  "adsPlannerLoadPromotablePages",
  [
    "AdsPromotablePageListStore",
    "adsStorePromiseAsyncGetForSyncStore",
    "immutable",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      r("promiseDone")(
        r("adsStorePromiseAsyncGetForSyncStore")(
          r("AdsPromotablePageListStore"),
          function () {
            return r("AdsPromotablePageListStore").getFor();
          },
        )
          .then(function (t) {
            var n = Array.from(r("immutable").Set(t.list));
            e(n);
          })
          .catch(function (t) {
            e([]);
          }),
      );
    }
    l.default = e;
  },
  98,
);
