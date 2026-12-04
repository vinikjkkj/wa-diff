__d(
  "WamViewOnceScreenshotActionsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8212"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamViewOnceScreenshotActionsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamViewOnceScreenshotActionsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamViewOnceScreenshotActionsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamViewOnceScreenshotActionsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_view_once_screenshot_actions",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
