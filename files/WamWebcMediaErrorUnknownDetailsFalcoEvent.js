__d(
  "WamWebcMediaErrorUnknownDetailsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8003"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcMediaErrorUnknownDetailsFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcMediaErrorUnknownDetailsFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcMediaErrorUnknownDetailsFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_media_error_unknown_details",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
