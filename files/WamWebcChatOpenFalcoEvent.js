__d(
  "WamWebcChatOpenFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8307"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcChatOpenFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcChatOpenFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcChatOpenFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create("wam_webc_chat_open", e, s),
      c = u;
    l.default = c;
  },
  98,
);
