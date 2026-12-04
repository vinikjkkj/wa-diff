__d(
  "WamAiResponseUserJourneyGenaiFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9102"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamAiResponseUserJourneyGenaiFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamAiResponseUserJourneyGenaiFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAiResponseUserJourneyGenaiFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAiResponseUserJourneyGenaiFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_ai_response_user_journey_genai",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
