__d(
  "WamQbmRichOrderStatusInteractionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8114"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "WamQbmRichOrderStatusInteractionFalcoEvent",
        ),
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamQbmRichOrderStatusInteractionFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmRichOrderStatusInteractionFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_qbm_rich_order_status_interaction",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
