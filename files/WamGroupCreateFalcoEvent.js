__d(
  "WamGroupCreateFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9171"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupCreateFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupCreateFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupCreateFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupCreateFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_group_create", s, u),
      d = c;
    l.default = d;
  },
  98,
);
