__d(
  "AdsVideoUploadCancelDataAction",
  [
    "AdsCreativeFlexDataProvider",
    "AdsCreativeFlexPushUploadCancelLoggerPlugin",
    "AdsCreativeFlexPushUploadCancelReducerPlugin",
    "AdsInstagramVideoUploaderDataProvider",
    "AdsMediaPickerVideoCreationPerfScenarioLoggerPlugins",
    "AdsToastCardDataProvider",
    "AdsVideoPickerOnUploadCancelReducerPlugin",
    "AdsVideoPickerUIDataProvider",
    "AdsVideoToastCardsCancelUploadReducerPlugin",
    "AdsVideoUploadCancelReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCreativeFlexPushUploadCancelReducerPlugin"),
            n("AdsCreativeFlexDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsVideoPickerOnUploadCancelReducerPlugin"),
            n("AdsVideoPickerUIDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsVideoToastCardsCancelUploadReducerPlugin"),
            n("AdsToastCardDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsVideoUploadCancelReducerPlugin"),
            n("AdsInstagramVideoUploaderDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [
          n("Laminar").__createLogger(
            "AdsCreativeFlexPushUploadCancelLoggerPlugin",
            n("AdsCreativeFlexPushUploadCancelLoggerPlugin"),
            { state: n("AdsCreativeFlexDataProvider") },
          ),
          n("Laminar").__createLogger(
            "AdsMediaPickerVideoCreationPerfScenarioLoggerPlugins.AdsVideoDialogUploadAndEncodeVideoAbandonLoggerPlugin",
            n("AdsMediaPickerVideoCreationPerfScenarioLoggerPlugins")
              .AdsVideoDialogUploadAndEncodeVideoAbandonLoggerPlugin,
            {},
          ),
        ];
      },
      "VIDEO.UPLOAD_CANCEL",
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
