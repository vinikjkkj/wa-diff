__d(
  "WamMobileConfigConsistencyStatsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8354"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMobileConfigConsistencyStatsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMobileConfigConsistencyStatsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMobileConfigConsistencyStatsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMobileConfigConsistencyStatsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_mobile_config_consistency_stats",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
