__d(
  "ConversionsAPIOnboardingEventConfigSuccessAction",
  [
    "ConversionsAPIOnboardingEventConfigDataProvider",
    "ConversionsAPIOnboardingEventConfigSuccessReducerPlugin",
    "Laminar",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [
          n("Laminar").__createReducer(
            n("ConversionsAPIOnboardingEventConfigSuccessReducerPlugin"),
            n("ConversionsAPIOnboardingEventConfigDataProvider"),
            {},
            "",
          ),
        ];
      },
      function () {
        return [];
      },
      "CONVERSIONS_API_ONBOARDING_FLOW.SAVE_EVENT_CONFIG_SUCCESS",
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
