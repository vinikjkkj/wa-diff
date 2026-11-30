__d(
  "AdsSavedAudienceSavedAudienceUpdateBatchDataAction",
  [
    "AdsSavedAudienceProvider",
    "AdsSavedAudienceSavedAudienceUpdateBatchDataReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsSavedAudienceSavedAudienceUpdateBatchDataReducerPlugin"),
            n("AdsSavedAudienceProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "SAVED_AUDIENCE.UPDATE_BATCH",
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
