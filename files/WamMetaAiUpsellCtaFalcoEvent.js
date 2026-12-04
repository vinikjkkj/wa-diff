__d(
  "WamMetaAiUpsellCtaFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7920"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMetaAiUpsellCtaFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMetaAiUpsellCtaFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMetaAiUpsellCtaFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMetaAiUpsellCtaFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_meta_ai_upsell_cta", s, u),
      d = c;
    l.default = d;
  },
  98,
);
