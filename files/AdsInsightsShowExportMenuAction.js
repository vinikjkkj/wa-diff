__d(
  "AdsInsightsShowExportMenuAction",
  [
    "AdsInsightsLayerViewProvider",
    "AdsInsightsLayerViewReducerPlugins",
    "Laminar",
    "ifRequired_FOR_LAMINAR_CODEGEN",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsInsightsLayerViewReducerPlugins").showExportMenu,
            n("AdsInsightsLayerViewProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsInsightsShowExportMenuActionLoggerPlugin",
            function (e) {
              return n("Laminar").__createLogger(
                "AdsInsightsShowExportMenuActionLoggerPlugin",
                e,
                {},
                ["AdsMgmtRegistry"],
              );
            },
          ),
        ];
      },
      "ADS_INSIGHTS_SHOW_EXPORT_MENU",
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
