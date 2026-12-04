__d(
  "WamEditBusinessProfileFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7962"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamEditBusinessProfileFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamEditBusinessProfileFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEditBusinessProfileFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEditBusinessProfileFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_edit_business_profile", s, u),
      d = c;
    l.default = d;
  },
  98,
);
