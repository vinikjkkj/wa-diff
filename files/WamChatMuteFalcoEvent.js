__d(
  "WamChatMuteFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8071"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamChatMuteFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamChatMuteFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChatMuteFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChatMuteFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_chat_mute", s, u),
      d = c;
    l.default = d;
  },
  98,
);
