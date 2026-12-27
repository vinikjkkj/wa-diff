__d(
  "SignalsConversionsAPISetupModalWithCAPIGRecommendationAction",
  [
    "Laminar",
    "SignalsConversionsAPISetupModalWithCAPIGRecommendationDataProvider",
    "SignalsConversionsAPISetupModalWithCAPIGRecommendationReducerPlugin",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n(
              "SignalsConversionsAPISetupModalWithCAPIGRecommendationReducerPlugin",
            ),
            n(
              "SignalsConversionsAPISetupModalWithCAPIGRecommendationDataProvider",
            ),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "SignalsConversionsAPISetupModalWithCAPIGRecommendationActionPlugin",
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
