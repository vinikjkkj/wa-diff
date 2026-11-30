__d(
  "AdsInsightsToggleQuickViewShareDialogAction",
  [
    "AdsInsightsLayerViewProvider",
    "AdsInsightsLayerViewReducerPlugins",
    "Laminar",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsInsightsLayerViewReducerPlugins").toggleQuickViewShareDialog,
            n("AdsInsightsLayerViewProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_INSIGHTS_TOGGLE_QUICK_VIEW_SHARE_DIALOG",
      void 0,
      function () {
        return r("vulture")("IiGo8NmuL2XOCsdBlBV1K3Dr9dY=");
      },
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    i.exports = e;
  },
  34,
);
