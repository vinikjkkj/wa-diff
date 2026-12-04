__d(
  "WamReceiptStanzaReceiveFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8183"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamReceiptStanzaReceiveFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamReceiptStanzaReceiveFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamReceiptStanzaReceiveFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamReceiptStanzaReceiveFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_receipt_stanza_receive", s, u),
      d = c;
    l.default = d;
  },
  98,
);
