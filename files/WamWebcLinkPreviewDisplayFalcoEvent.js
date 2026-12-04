__d(
  "WamWebcLinkPreviewDisplayFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8201"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcLinkPreviewDisplayFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcLinkPreviewDisplayFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcLinkPreviewDisplayFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_link_preview_display",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
