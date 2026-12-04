__d(
  "WamSmbDataSharingConsentStateFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8174"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSmbDataSharingConsentStateFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSmbDataSharingConsentStateFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbDataSharingConsentStateFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbDataSharingConsentStateFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_smb_data_sharing_consent_state",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
