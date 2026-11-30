__d(
  "AdsACOAssetManagerUpdateStatusAction",
  [
    "AdsACOAssetManagerDataProvider",
    "AdsACOAssetManagerUpdateStatusReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsACOAssetManagerUpdateStatusReducerPlugin"),
            n("AdsACOAssetManagerDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsACOAssetManagerUpdateStatusActionPlugin",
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
