__d(
  "WamChatMessageCountsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8124"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamChatMessageCountsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamChatMessageCountsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChatMessageCountsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChatMessageCountsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_chat_message_counts", s, u),
      d = c;
    l.default = d;
  },
  98,
);
