__d(
  "WamDefenseModeQuarantineFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8352"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamDefenseModeQuarantineFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamDefenseModeQuarantineFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDefenseModeQuarantineFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDefenseModeQuarantineFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_defense_mode_quarantine", s, u),
      d = c;
    l.default = d;
  },
  98,
);
