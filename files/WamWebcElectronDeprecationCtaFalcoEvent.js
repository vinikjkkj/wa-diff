__d(
  "WamWebcElectronDeprecationCtaFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8293"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcElectronDeprecationCtaFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcElectronDeprecationCtaFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcElectronDeprecationCtaFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_electron_deprecation_cta",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
