__d(
  "WamThreadInteractionDataAiFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8002"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamThreadInteractionDataAiFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamThreadInteractionDataAiFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataAiFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataAiFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_thread_interaction_data_ai",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
