__d(
  "AdsCreationDestinationWebsiteDestinationDataLoadedDataAction",
  [
    "AdsCFWebsiteDestinationProvider",
    "AdsDestinationWebsiteDestinationDataLoadedReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsDestinationWebsiteDestinationDataLoadedReducerPlugin"),
            n("AdsCFWebsiteDestinationProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_CREATION.WEBSITE_DESTINATION_DATA_LOADED",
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
