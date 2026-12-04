__d(
  "WamStatusCrossPostFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8132"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamStatusCrossPostFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamStatusCrossPostFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStatusCrossPostFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStatusCrossPostFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_status_cross_post", s, u),
      d = c;
    l.default = d;
  },
  98,
);
