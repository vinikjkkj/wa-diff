__d(
  "WamWaffleDailyV3FalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8080"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWaffleDailyV3FalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWaffleDailyV3FalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaffleDailyV3FalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaffleDailyV3FalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_waffle_daily_v3", s, u),
      d = c;
    l.default = d;
  },
  98,
);
