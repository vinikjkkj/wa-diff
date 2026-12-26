__d(
  "AdsPagePostBatchLoadErrorDataAction",
  [
    "AdsPagePostBatchLoadErrorDataReducerPlugin",
    "AdsPagePostProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsPagePostBatchLoadErrorDataReducerPlugin"),
            n("AdsPagePostProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "PAGE_POST.BATCH_LOAD_ERROR",
      void 0,
      void 0,
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    a.exports = e;
  },
  null,
);
