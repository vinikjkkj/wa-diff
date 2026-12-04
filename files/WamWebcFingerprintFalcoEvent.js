__d(
  "WamWebcFingerprintFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8346"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWebcFingerprintFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcFingerprintFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcFingerprintFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcFingerprintFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_webc_fingerprint", s, u),
      d = c;
    l.default = d;
  },
  98,
);
