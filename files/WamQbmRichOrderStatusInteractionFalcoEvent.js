__d(
  "WamQbmRichOrderStatusInteractionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8114"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamQbmRichOrderStatusInteractionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamQbmRichOrderStatusInteractionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmRichOrderStatusInteractionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmRichOrderStatusInteractionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_qbm_rich_order_status_interaction",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
