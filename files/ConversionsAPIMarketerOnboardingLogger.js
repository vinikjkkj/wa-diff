__d(
  "ConversionsAPIMarketerOnboardingLogger",
  [
    "$InternalEnum",
    "AdsApplicationUtils",
    "SignalsConversionsAPIAdsManagerLogger",
    "SignalsEventsManagerLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsApplicationUtils").isPowerEditor()
        ? r("SignalsConversionsAPIAdsManagerLogger")
        : r("SignalsEventsManagerLogger"),
      s = e.scope("CONVERIONS_API_ONBOARDING"),
      u = n("$InternalEnum").Mirrored([
        "AUTO_SELECT_MANUAL",
        "AUTO_SELECT_PI",
        "OPEN_PARAMETER_HELP_DOC",
        "SETUP_METHOD_STEP",
      ]);
    ((l.ConversionsAPIMarketerOnboardingLogger = s), (l.Actions = u));
  },
  98,
);
