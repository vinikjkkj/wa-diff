__d(
  "AdsDraftPublishFragmentStartedAction",
  [
    "AdsDraftPublishingManagerFragmentStartedReducerPlugin",
    "AdsDraftPublishingManagerProvider",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsDraftPublishingManagerFragmentStartedReducerPlugin"),
            n("AdsDraftPublishingManagerProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "DRAFT_PUBLISH_FRAGMENT_STARTED",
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
