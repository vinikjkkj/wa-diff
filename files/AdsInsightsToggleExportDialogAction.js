__d(
  "AdsInsightsToggleExportDialogAction",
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
            n("AdsInsightsLayerViewReducerPlugins").toggleExportDialog,
            n("AdsInsightsLayerViewProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [
          n("ifRequired_FOR_LAMINAR_CODEGEN")(
            "AdsInsightsToggleExportDialogActionLoggerPlugin",
            function (e) {
              return n("Laminar").__createLogger(
                "AdsInsightsToggleExportDialogActionLoggerPlugin",
                e,
                {},
                ["AdsMgmtRegistry"],
              );
            },
          ),
        ];
      },
      "ADS_INSIGHTS_TOGGLE_EXPORT_DIALOG",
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
