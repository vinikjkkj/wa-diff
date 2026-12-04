__d(
  "WamPrivacySettingsClickFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8378"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPrivacySettingsClickFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPrivacySettingsClickFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPrivacySettingsClickFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPrivacySettingsClickFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_privacy_settings_click", s, u),
      d = c;
    l.default = d;
  },
  98,
);
