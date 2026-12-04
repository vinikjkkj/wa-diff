__d(
  "WamWamClientErrorsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7948"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWamClientErrorsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWamClientErrorsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWamClientErrorsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWamClientErrorsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_wam_client_errors", s, u),
      d = c;
    l.default = d;
  },
  98,
);
