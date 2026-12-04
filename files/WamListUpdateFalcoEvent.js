__d(
  "WamListUpdateFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8056"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamListUpdateFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamListUpdateFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamListUpdateFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamListUpdateFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_list_update", s, u),
      d = c;
    l.default = d;
  },
  98,
);
