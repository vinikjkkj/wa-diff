__d(
  "AdsSavedAudienceSavedAudienceBatchLoadedDataAction",
  [
    "AdsSavedAudienceProvider",
    "AdsSavedAudienceSavedAudienceBatchLoadedDataReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsSavedAudienceSavedAudienceBatchLoadedDataReducerPlugin"),
            n("AdsSavedAudienceProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "SAVED_AUDIENCE.BATCH_LOADED",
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
