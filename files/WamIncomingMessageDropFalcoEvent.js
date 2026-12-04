__d(
  "WamIncomingMessageDropFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8341"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamIncomingMessageDropFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamIncomingMessageDropFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamIncomingMessageDropFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamIncomingMessageDropFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_incoming_message_drop", s, u),
      d = c;
    l.default = d;
  },
  98,
);
