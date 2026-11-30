__d(
  "AdsCreationDestinationWebsiteDestinationLoadingFailedDataAction",
  [
    "AdsCFWebsiteDestinationProvider",
    "AdsCreationDestinationWebsiteDestinationLoadingFailedReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n(
              "AdsCreationDestinationWebsiteDestinationLoadingFailedReducerPlugin",
            ),
            n("AdsCFWebsiteDestinationProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_CREATION.WEBSITE_DESTINATION_LOADING_FAILED",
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
