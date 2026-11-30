__d(
  "AdsInsightsToggleExportMenuAction",
  [
    "AdsInsightsLayerViewProvider",
    "AdsInsightsLayerViewReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsInsightsLayerViewReducerPlugins").toggleExportMenu,
            n("AdsInsightsLayerViewProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_INSIGHTS_TOGGLE_EXPORT_MENU",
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
