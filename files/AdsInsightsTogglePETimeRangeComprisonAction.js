__d(
  "AdsInsightsTogglePETimeRangeComprisonAction",
  [
    "AdsInsightsTableUserSettingsProvider",
    "AdsInsightsTableUserSettingsReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsInsightsTableUserSettingsReducerPlugins")
              .toggleTimeRangeComparisonButton,
            n("AdsInsightsTableUserSettingsProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_INSIGHTS_TOGGLE_TIME_RANGE_COMPRISON_BUTTON",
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
