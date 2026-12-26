__d(
  "AdsExperimentsDeliveryPushCancelAction",
  [
    "AdsExperimentsDeliveryPushCanceledStudyIDsProvider",
    "AdsExperimentsDeliveryPushCanceledStudyIDsReducerPlugin",
    "AdsExperimentsDeliveryPushStateProvider",
    "AdsExperimentsDeliveryPushStateReducerPlugins",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("AdsExperimentsDeliveryPushCanceledStudyIDsReducerPlugin"),
            n("AdsExperimentsDeliveryPushCanceledStudyIDsProvider"),
            {},
            "",
          ),
          n("Laminar").__createReducer(
            n("AdsExperimentsDeliveryPushStateReducerPlugins")
              .AdsExperimentsDeliveryPushCancelReducerPlugin,
            n("AdsExperimentsDeliveryPushStateProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "AdsExperimentsDeliveryPushCancelActionPlugin",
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
