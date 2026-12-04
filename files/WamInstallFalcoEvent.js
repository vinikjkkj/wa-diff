__d(
  "WamInstallFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8261"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamInstallFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamInstallFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamInstallFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamInstallFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_install", s, u),
      d = c;
    l.default = d;
  },
  98,
);
