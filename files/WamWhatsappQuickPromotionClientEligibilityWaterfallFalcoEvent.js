__d(
  "WamWhatsappQuickPromotionClientEligibilityWaterfallFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8234"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef(
          "WamWhatsappQuickPromotionClientEligibilityWaterfallFalcoEvent",
        ),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef(
          "WamWhatsappQuickPromotionClientEligibilityWaterfallFalcoEvent",
        ),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWhatsappQuickPromotionClientEligibilityWaterfallFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWhatsappQuickPromotionClientEligibilityWaterfallFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_whatsapp_quick_promotion_client_eligibility_waterfall",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
