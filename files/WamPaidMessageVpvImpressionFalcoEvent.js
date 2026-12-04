__d(
  "WamPaidMessageVpvImpressionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8090"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPaidMessageVpvImpressionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPaidMessageVpvImpressionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPaidMessageVpvImpressionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPaidMessageVpvImpressionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_paid_message_vpv_impression",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
