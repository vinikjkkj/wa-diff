__d(
  "WamStructuredMessageBuyerInteractionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8345"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamStructuredMessageBuyerInteractionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamStructuredMessageBuyerInteractionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStructuredMessageBuyerInteractionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStructuredMessageBuyerInteractionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_structured_message_buyer_interaction",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
