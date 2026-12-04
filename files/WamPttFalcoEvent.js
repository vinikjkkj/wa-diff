__d(
  "WamPttFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8366"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPttFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPttFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef("WamPttFalcoEvent"),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPttFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_ptt", s, u),
      d = c;
    l.default = d;
  },
  98,
);
