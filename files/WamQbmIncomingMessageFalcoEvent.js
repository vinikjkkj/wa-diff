__d(
  "WamQbmIncomingMessageFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8316"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamQbmIncomingMessageFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamQbmIncomingMessageFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmIncomingMessageFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmIncomingMessageFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_qbm_incoming_message", s, u),
      d = c;
    l.default = d;
  },
  98,
);
