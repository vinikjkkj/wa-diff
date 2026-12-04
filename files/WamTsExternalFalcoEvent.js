__d(
  "WamTsExternalFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7956"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamTsExternalFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamTsExternalFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTsExternalFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTsExternalFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_ts_external", s, u),
      d = c;
    l.default = d;
  },
  98,
);
