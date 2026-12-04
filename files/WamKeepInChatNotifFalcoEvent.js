__d(
  "WamKeepInChatNotifFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8126"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamKeepInChatNotifFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamKeepInChatNotifFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamKeepInChatNotifFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamKeepInChatNotifFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_keep_in_chat_notif", s, u),
      d = c;
    l.default = d;
  },
  98,
);
