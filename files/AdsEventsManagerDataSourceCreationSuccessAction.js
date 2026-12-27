__d(
  "AdsEventsManagerDataSourceCreationSuccessAction",
  [
    "AdsEventsManagerLoadUserSignalsReducerPlugins",
    "AdsEventsManagerNewlyCreatedDataSourceDetailsProvider",
    "AdsEventsManagerNewlyCreatedDataSourceDetailsReducerPlugin",
    "AdsEventsManagerRefetchPixelOnUpdateReducerPlugins",
    "AdsEventsManagerURLProvider",
    "AdsUserSignalsCreatedKeysDataProvider",
    "AdsUserSignalsCreatedKeysReducerPlugins",
    "AdsUserSignalsDataProvider",
    "Laminar",
    "SignalsPixelDataProvider",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsEventsManagerLoadUserSignalsReducerPlugins").onCreateCRM,
            n("AdsUserSignalsDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsEventsManagerNewlyCreatedDataSourceDetailsReducerPlugin"),
            n("AdsEventsManagerNewlyCreatedDataSourceDetailsProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsEventsManagerRefetchPixelOnUpdateReducerPlugins")
              .onCreateRefetchCRM,
            n("SignalsPixelDataProvider"),
            { urlData: n("AdsEventsManagerURLProvider") },
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsUserSignalsCreatedKeysReducerPlugins").onCreate,
            n("AdsUserSignalsCreatedKeysDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsEventsManagerDataSourceCreationSuccessActionPlugin",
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
