__d(
  "WamStatusPosterActionsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8317"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamStatusPosterActionsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamStatusPosterActionsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStatusPosterActionsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStatusPosterActionsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_status_poster_actions", s, u),
      d = c;
    l.default = d;
  },
  98,
);
