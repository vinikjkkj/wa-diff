__d(
  "AdsSetVideoEnhancementResultsAction",
  [
    "AdsSFMediaPickerDataProvider",
    "AdsSetVideoEnhancementResultsDroppedStaleLoggerPlugin",
    "AdsSetVideoEnhancementResultsReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsSetVideoEnhancementResultsReducerPlugin"),
            n("AdsSFMediaPickerDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [
          n("Laminar").__createLogger(
            "AdsSetVideoEnhancementResultsDroppedStaleLoggerPlugin",
            n("AdsSetVideoEnhancementResultsDroppedStaleLoggerPlugin"),
            { mediaPickerState: n("AdsSFMediaPickerDataProvider") },
          ),
        ];
      },
      "AdsSetVideoEnhancementResultsActionPlugin",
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
