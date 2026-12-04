__d(
  "WamForwardSendFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8275"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamForwardSendFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamForwardSendFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamForwardSendFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamForwardSendFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_forward_send", s, u),
      d = c;
    l.default = d;
  },
  98,
);
