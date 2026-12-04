__d(
  "WamDisappearingModeSettingEventsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8149"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamDisappearingModeSettingEventsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamDisappearingModeSettingEventsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDisappearingModeSettingEventsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDisappearingModeSettingEventsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_disappearing_mode_setting_events",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
