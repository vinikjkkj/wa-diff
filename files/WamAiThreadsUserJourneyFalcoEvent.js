__d(
  "WamAiThreadsUserJourneyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7950"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamAiThreadsUserJourneyFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamAiThreadsUserJourneyFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAiThreadsUserJourneyFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAiThreadsUserJourneyFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_ai_threads_user_journey", s, u),
      d = c;
    l.default = d;
  },
  98,
);
