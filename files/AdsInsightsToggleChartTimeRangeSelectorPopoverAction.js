__d(
  "AdsInsightsToggleChartTimeRangeSelectorPopoverAction",
  [
    "AdsInsightsToggleChartTimeRangeSelectorPopoverReducerPlugin",
    "AdsPEInsightsStatRangeUIProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsInsightsToggleChartTimeRangeSelectorPopoverReducerPlugin"),
            n("AdsPEInsightsStatRangeUIProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_INSIGHTS_TOGGLE_CHART_TIME_RANGE_SELECTOR_POPOVER",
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
