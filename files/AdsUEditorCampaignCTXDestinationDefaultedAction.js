__d(
  "AdsUEditorCampaignCTXDestinationDefaultedAction",
  [
    "AdsCTXDestinationDefaultedDataProvider",
    "AdsCTXDestinationDefaultedReducerPlugin",
    "Laminar",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsCTXDestinationDefaultedReducerPlugin"),
            n("AdsCTXDestinationDefaultedDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsUEditorCampaignCTXDestinationDefaultedActionPlugin",
      void 0,
      function () {
        return r("vulture")("2co5tSH8OPfmhZ8hkNFAcCxoSLU=");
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
