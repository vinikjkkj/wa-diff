__d(
  "WamSmbDataSharingConsentScreenFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8001"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSmbDataSharingConsentScreenFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSmbDataSharingConsentScreenFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbDataSharingConsentScreenFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbDataSharingConsentScreenFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_smb_data_sharing_consent_screen",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
