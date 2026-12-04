__d(
  "WamNotificationSettingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8058"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamNotificationSettingFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamNotificationSettingFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNotificationSettingFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNotificationSettingFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_notification_setting", s, u),
      d = c;
    l.default = d;
  },
  98,
);
