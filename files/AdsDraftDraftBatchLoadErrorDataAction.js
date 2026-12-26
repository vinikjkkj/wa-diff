__d(
  "AdsDraftDraftBatchLoadErrorDataAction",
  ["AdsDraftDraftBatchErrorDataReducerPlugin", "AdsDraftProvider", "Laminar"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsDraftDraftBatchErrorDataReducerPlugin"),
            n("AdsDraftProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsDraft.DRAFT.BATCH_LOAD_ERROR",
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
