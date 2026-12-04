__d(
  "WamEphemeralSettingChangeFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8189"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamEphemeralSettingChangeFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamEphemeralSettingChangeFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEphemeralSettingChangeFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEphemeralSettingChangeFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_ephemeral_setting_change", s, u),
      d = c;
    l.default = d;
  },
  98,
);
