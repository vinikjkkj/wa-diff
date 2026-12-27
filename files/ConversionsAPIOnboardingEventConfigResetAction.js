__d(
  "ConversionsAPIOnboardingEventConfigResetAction",
  [
    "ConversionsAPIOnboardingEventConfigDataProvider",
    "ConversionsAPIOnboardingEventConfigResetReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("ConversionsAPIOnboardingEventConfigResetReducerPlugin"),
            n("ConversionsAPIOnboardingEventConfigDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "CONVERSIONS_API_ONBOARDING_FLOW.SAVE_EVENT_CONFIG_RESET",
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
