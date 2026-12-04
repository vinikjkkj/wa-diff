__d(
  "WamStructuredMessageBuyerReceiveFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8116"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamStructuredMessageBuyerReceiveFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamStructuredMessageBuyerReceiveFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStructuredMessageBuyerReceiveFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStructuredMessageBuyerReceiveFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_structured_message_buyer_receive",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
