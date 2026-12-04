__d(
  "WamQbmMessageClickFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7907"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamQbmMessageClickFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamQbmMessageClickFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmMessageClickFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmMessageClickFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_qbm_message_click", s, u),
      d = c;
    l.default = d;
  },
  98,
);
