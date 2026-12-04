__d(
  "WamThreadInteractionDataFrameworkHealthFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8036"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamThreadInteractionDataFrameworkHealthFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamThreadInteractionDataFrameworkHealthFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataFrameworkHealthFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataFrameworkHealthFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_thread_interaction_data_framework_health",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
