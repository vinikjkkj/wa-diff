__d(
  "WamPrekeysDepletionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7888"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPrekeysDepletionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPrekeysDepletionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPrekeysDepletionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPrekeysDepletionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_prekeys_depletion", s, u),
      d = c;
    l.default = d;
  },
  98,
);
