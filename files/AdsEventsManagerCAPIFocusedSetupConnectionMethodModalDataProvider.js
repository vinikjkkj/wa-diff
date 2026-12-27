__d(
  "AdsEventsManagerCAPIFocusedSetupConnectionMethodModalDataProvider",
  [
    "AdsEventsManagerCAPIFocusedSetupConnectionMethodModalDataProviderPlugin",
    "AdsEventsManagerPersonalizedOnboardingSurveyTriggerConditionProvider",
    "AdsEventsmanagerPersonalizedOnboardingControlSurveyStateTriggerReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    a.exports = n("Laminar").__createProvider(
      n(
        "AdsEventsManagerCAPIFocusedSetupConnectionMethodModalDataProviderPlugin",
      ),
      "AdsEventsManagerCAPIFocusedSetupConnectionMethodModalDataProviderPlugin",
      function () {
        return [
          n("Laminar").__createTriggerReducer(
            n(
              "AdsEventsmanagerPersonalizedOnboardingControlSurveyStateTriggerReducerPlugin",
            ),
            "AdsEventsmanagerPersonalizedOnboardingControlSurveyStateTriggerReducerPlugin",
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
