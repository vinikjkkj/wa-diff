__d(
  "AdsUserSignalsDataProvider",
  [
    "AdsEventsManagerNotificationCenterStateProvider",
    "AdsEventsManagerNotificationCenterStateTriggerReducerPlugin",
    "AdsUserSignalsDataProviderPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    a.exports = n("Laminar").__createProvider(
      n("AdsUserSignalsDataProviderPlugin"),
      "AdsUserSignalsDataProviderPlugin",
      function () {
        return [
          n("Laminar").__createTriggerReducer(
            n("AdsEventsManagerNotificationCenterStateTriggerReducerPlugin"),
            "AdsEventsManagerNotificationCenterStateTriggerReducerPlugin",
            n("AdsEventsManagerNotificationCenterStateProvider"),
          ),
        ];
      },
      void 0,
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
  },
  null,
);
