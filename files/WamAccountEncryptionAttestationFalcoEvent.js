__d(
  "WamAccountEncryptionAttestationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9149"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamAccountEncryptionAttestationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamAccountEncryptionAttestationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAccountEncryptionAttestationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAccountEncryptionAttestationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_account_encryption_attestation",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
