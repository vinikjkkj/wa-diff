__d(
  "AdsInsightsToggleSummaryBreakdownAction",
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
              .toggleSummaryBreakdown,
            n("AdsInsightsTableUserSettingsProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_INSIGHTS_TOGGLE_SUMMARY_BREAKDOWN",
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
