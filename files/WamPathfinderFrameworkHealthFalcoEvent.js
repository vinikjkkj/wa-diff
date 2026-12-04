__d(
  "WamPathfinderFrameworkHealthFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9141"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPathfinderFrameworkHealthFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPathfinderFrameworkHealthFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPathfinderFrameworkHealthFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPathfinderFrameworkHealthFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_pathfinder_framework_health",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
