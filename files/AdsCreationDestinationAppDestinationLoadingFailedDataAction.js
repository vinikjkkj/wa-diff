__d(
  "AdsCreationDestinationAppDestinationLoadingFailedDataAction",
  [
    "AdsCFAppDestinationDataProvider",
    "AdsCreationDestinationAppDestinationLoadingFailedDataReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n(
              "AdsCreationDestinationAppDestinationLoadingFailedDataReducerPlugin",
            ),
            n("AdsCFAppDestinationDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_CREATION.APP_DESTINATION_LOADING_FAILED",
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
