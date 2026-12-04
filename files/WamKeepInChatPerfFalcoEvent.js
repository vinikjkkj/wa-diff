__d(
  "WamKeepInChatPerfFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8055"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamKeepInChatPerfFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamKeepInChatPerfFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamKeepInChatPerfFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamKeepInChatPerfFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_keep_in_chat_perf", s, u),
      d = c;
    l.default = d;
  },
  98,
);
