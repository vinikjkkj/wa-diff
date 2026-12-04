__d(
  "WamUsernameExposedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8138"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamUsernameExposedFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamUsernameExposedFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUsernameExposedFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUsernameExposedFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_username_exposed", s, u),
      d = c;
    l.default = d;
  },
  98,
);
