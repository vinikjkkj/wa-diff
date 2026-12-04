__d(
  "WamViewBusinessProfileFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8107"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamViewBusinessProfileFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamViewBusinessProfileFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamViewBusinessProfileFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamViewBusinessProfileFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_view_business_profile", s, u),
      d = c;
    l.default = d;
  },
  98,
);
