__d(
  "AdsInsightsToggleTimeRangeSelectorPopoverAction",
  [
    "AdsInsightsToggleTimeRangeSelectorPopoverReducerPlugin",
    "AdsPETableStatRangeUIProvider",
    "Laminar",
    "ifRequired_FOR_LAMINAR_CODEGEN",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsInsightsToggleTimeRangeSelectorPopoverReducerPlugin"),
            n("AdsPETableStatRangeUIProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsInsightsToggleTimeRangeSelectorPopoverActionLoggerPlugin",
            function (e) {
              return n("Laminar").__createLogger(
                "AdsInsightsToggleTimeRangeSelectorPopoverActionLoggerPlugin",
                e,
                {},
                ["AdsMgmtRegistry"],
              );
            },
          ),
        ];
      },
      "ADS_INSIGHTS_TOGGLE_TIME_RANGE_SELECTOR_POPOVER",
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
