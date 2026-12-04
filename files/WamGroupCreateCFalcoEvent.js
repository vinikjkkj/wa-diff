__d(
  "WamGroupCreateCFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8044"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupCreateCFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupCreateCFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupCreateCFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupCreateCFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_group_create_c", s, u),
      d = c;
    l.default = d;
  },
  98,
);
