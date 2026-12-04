__d(
  "WamWebHdMediaAwarenessInteractionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8050"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebHdMediaAwarenessInteractionFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebHdMediaAwarenessInteractionFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebHdMediaAwarenessInteractionFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_hd_media_awareness_interaction",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
