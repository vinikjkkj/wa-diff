__d(
  "WamScreenLockSettingsDataFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("7923"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamScreenLockSettingsDataFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamScreenLockSettingsDataFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamScreenLockSettingsDataFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_screen_lock_settings_data",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
