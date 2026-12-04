__d(
  "WamTextMessageUserJourneyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8159"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamTextMessageUserJourneyFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamTextMessageUserJourneyFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTextMessageUserJourneyFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTextMessageUserJourneyFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_text_message_user_journey",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
