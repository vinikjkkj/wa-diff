__d(
  "AdsInsightsToggleShareLinkDialogAction",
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
            n("AdsInsightsLayerViewReducerPlugins").toggleShareLinkDialog,
            n("AdsInsightsLayerViewProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "ADS_INSIGHTS_TOGGLE_SHARE_LINK_DIALOG",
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
