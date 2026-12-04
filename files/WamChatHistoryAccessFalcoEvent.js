__d(
  "WamChatHistoryAccessFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8082"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamChatHistoryAccessFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamChatHistoryAccessFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChatHistoryAccessFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChatHistoryAccessFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_chat_history_access", s, u),
      d = c;
    l.default = d;
  },
  98,
);
