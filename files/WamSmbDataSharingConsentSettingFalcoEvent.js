__d(
  "WamSmbDataSharingConsentSettingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8245"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSmbDataSharingConsentSettingFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSmbDataSharingConsentSettingFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbDataSharingConsentSettingFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbDataSharingConsentSettingFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_smb_data_sharing_consent_setting",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
