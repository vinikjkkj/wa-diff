__d(
  "AdsUseExistingPostModalOnRowSelectDataAction",
  [
    "AdsUseExistingPostModalOnRowSelectDataProvider",
    "AdsUseExistingPostModalOnRowSelectDataReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsUseExistingPostModalOnRowSelectDataReducerPlugin"),
            n("AdsUseExistingPostModalOnRowSelectDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_CREATE_POST.ROW_SELECT_ACTION",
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
