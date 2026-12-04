__d(
  "WamWebcWhatsNewImpressionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9093"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcWhatsNewImpressionFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcWhatsNewImpressionFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcWhatsNewImpressionFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_whats_new_impression",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
