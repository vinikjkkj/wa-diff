__d(
  "WamDisappearingMessageKeepInChatFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8084"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamDisappearingMessageKeepInChatFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamDisappearingMessageKeepInChatFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDisappearingMessageKeepInChatFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDisappearingMessageKeepInChatFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_disappearing_message_keep_in_chat",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
