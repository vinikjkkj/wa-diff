__d(
  "WamCtwaOrderSignalFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7976"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamCtwaOrderSignalFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamCtwaOrderSignalFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCtwaOrderSignalFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCtwaOrderSignalFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_ctwa_order_signal", s, u),
      d = c;
    l.default = d;
  },
  98,
);
