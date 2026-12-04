__d(
  "WamWebcMessageProcessingPerfFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("7912"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcMessageProcessingPerfFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcMessageProcessingPerfFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcMessageProcessingPerfFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_message_processing_perf",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
