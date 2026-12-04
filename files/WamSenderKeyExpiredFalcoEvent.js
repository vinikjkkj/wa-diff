__d(
  "WamSenderKeyExpiredFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8067"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSenderKeyExpiredFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSenderKeyExpiredFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSenderKeyExpiredFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSenderKeyExpiredFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_sender_key_expired", s, u),
      d = c;
    l.default = d;
  },
  98,
);
