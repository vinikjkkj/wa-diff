__d(
  "AdsDraftDraftClosedDataAction",
  [
    "AdsAdgroupFrozenFieldsDataProvider",
    "AdsAdgroupFrozenFieldsDraftPublishedReducerPlugin",
    "AdsExperimentsPostPublishDraftClosedModalReducerPlugin",
    "AdsExperimentsPostPublishModalDisplayProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsAdgroupFrozenFieldsDraftPublishedReducerPlugin"),
            n("AdsAdgroupFrozenFieldsDataProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsExperimentsPostPublishDraftClosedModalReducerPlugin"),
            n("AdsExperimentsPostPublishModalDisplayProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsDraft.DRAFT.CLOSED",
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
