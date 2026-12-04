__d(
  "WamJoinableCallFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7884"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamJoinableCallFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamJoinableCallFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamJoinableCallFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamJoinableCallFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_joinable_call", s, u),
      d = c;
    l.default = d;
  },
  98,
);
