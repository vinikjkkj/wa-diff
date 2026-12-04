__d(
  "WamLabelEventFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8026"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamLabelEventFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamLabelEventFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLabelEventFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLabelEventFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_label_event", s, u),
      d = c;
    l.default = d;
  },
  98,
);
