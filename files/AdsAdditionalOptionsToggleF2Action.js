__d(
  "AdsAdditionalOptionsToggleF2Action",
  [
    "AdsAdditionalOptionsSectionVisibilityDataProvider",
    "AdsAdditionalOptionsToggleF2ReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsAdditionalOptionsToggleF2ReducerPlugin"),
            n("AdsAdditionalOptionsSectionVisibilityDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsAdditionalOptionsToggleF2ActionPlugin",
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
