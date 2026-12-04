__d(
  "WamDisappearingModeSettingChangeFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8260"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamDisappearingModeSettingChangeFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamDisappearingModeSettingChangeFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDisappearingModeSettingChangeFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDisappearingModeSettingChangeFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_disappearing_mode_setting_change",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
