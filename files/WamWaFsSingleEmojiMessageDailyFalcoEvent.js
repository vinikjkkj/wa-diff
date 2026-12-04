__d(
  "WamWaFsSingleEmojiMessageDailyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8049"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWaFsSingleEmojiMessageDailyFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWaFsSingleEmojiMessageDailyFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaFsSingleEmojiMessageDailyFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaFsSingleEmojiMessageDailyFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_wa_fs_single_emoji_message_daily",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
