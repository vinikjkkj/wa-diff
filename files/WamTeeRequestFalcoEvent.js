__d(
  "WamTeeRequestFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8331"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamTeeRequestFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamTeeRequestFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTeeRequestFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTeeRequestFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_tee_request", s, u),
      d = c;
    l.default = d;
  },
  98,
);
