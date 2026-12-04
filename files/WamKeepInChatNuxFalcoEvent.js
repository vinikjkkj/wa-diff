__d(
  "WamKeepInChatNuxFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8374"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamKeepInChatNuxFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamKeepInChatNuxFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamKeepInChatNuxFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamKeepInChatNuxFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_keep_in_chat_nux", s, u),
      d = c;
    l.default = d;
  },
  98,
);
