__d(
  "AdsSavedAudienceSavedAudienceBatchUpdateErrorDataAction",
  [
    "AdsSavedAudienceProvider",
    "AdsSavedAudienceSavedAudienceBatchUpdateErrorDataReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsSavedAudienceSavedAudienceBatchUpdateErrorDataReducerPlugin"),
            n("AdsSavedAudienceProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "SAVED_AUDIENCE.BATCH_UPDATE_ERROR",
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
