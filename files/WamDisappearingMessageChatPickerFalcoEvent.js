__d(
  "WamDisappearingMessageChatPickerFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8072"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamDisappearingMessageChatPickerFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamDisappearingMessageChatPickerFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDisappearingMessageChatPickerFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDisappearingMessageChatPickerFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_disappearing_message_chat_picker",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
