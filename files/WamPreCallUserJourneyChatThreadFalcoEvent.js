__d(
  "WamPreCallUserJourneyChatThreadFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8365"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPreCallUserJourneyChatThreadFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPreCallUserJourneyChatThreadFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPreCallUserJourneyChatThreadFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPreCallUserJourneyChatThreadFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_pre_call_user_journey_chat_thread",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
