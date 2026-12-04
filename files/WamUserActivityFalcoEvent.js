__d(
  "WamUserActivityFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7988"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamUserActivityFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamUserActivityFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUserActivityFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUserActivityFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_user_activity", s, u),
      d = c;
    l.default = d;
  },
  98,
);
