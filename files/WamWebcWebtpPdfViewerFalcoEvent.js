__d(
  "WamWebcWebtpPdfViewerFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8038"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcWebtpPdfViewerFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcWebtpPdfViewerFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcWebtpPdfViewerFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create("wam_webc_webtp_pdf_viewer", e, s),
      c = u;
    l.default = c;
  },
  98,
);
