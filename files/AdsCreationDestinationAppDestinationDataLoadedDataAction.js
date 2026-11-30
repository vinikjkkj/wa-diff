__d(
  "AdsCreationDestinationAppDestinationDataLoadedDataAction",
  [
    "AdsCFAppDestinationDataProvider",
    "AdsCFDestinationAppDestinationDataLoadedDataReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCFDestinationAppDestinationDataLoadedDataReducerPlugin"),
            n("AdsCFAppDestinationDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_CREATION.APP_DESTINATION_DATA_LOADED",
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
