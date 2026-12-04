__d(
  "WamLimitSharingSettingUpdateFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8298"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamLimitSharingSettingUpdateFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamLimitSharingSettingUpdateFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLimitSharingSettingUpdateFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLimitSharingSettingUpdateFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_limit_sharing_setting_update",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
