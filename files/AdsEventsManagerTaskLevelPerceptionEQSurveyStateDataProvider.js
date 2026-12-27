__d(
  "AdsEventsManagerTaskLevelPerceptionEQSurveyStateDataProvider",
  [
    "AdsEventsManagerPersonalizedOnboardingSurveyTriggerConditionProvider",
    "AdsEventsManagerPersonalizedOnboardingSurveyUXFlowTriggerReducerPlugin",
    "AdsEventsManagerTaskLevelPerceptionEQSurveyStateDataProviderPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    a.exports = n("Laminar").__createProvider(
      n("AdsEventsManagerTaskLevelPerceptionEQSurveyStateDataProviderPlugin"),
      "AdsEventsManagerTaskLevelPerceptionEQSurveyStateDataProviderPlugin",
      function () {
        return [
          n("Laminar").__createTriggerReducer(
            n(
              "AdsEventsManagerPersonalizedOnboardingSurveyUXFlowTriggerReducerPlugin",
            ),
            "AdsEventsManagerPersonalizedOnboardingSurveyUXFlowTriggerReducerPlugin",
            n(
              "AdsEventsManagerPersonalizedOnboardingSurveyTriggerConditionProvider",
            ),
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
