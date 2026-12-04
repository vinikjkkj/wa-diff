__d(
  "WamWebcLinkPreviewResponseHandleFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8308"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcLinkPreviewResponseHandleFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcLinkPreviewResponseHandleFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcLinkPreviewResponseHandleFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_link_preview_response_handle",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
