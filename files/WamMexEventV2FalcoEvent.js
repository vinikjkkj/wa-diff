__d(
  "WamMexEventV2FalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7900"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMexEventV2FalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMexEventV2FalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMexEventV2FalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMexEventV2FalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_mex_event_v2", s, u),
      d = c;
    l.default = d;
  },
  98,
);
