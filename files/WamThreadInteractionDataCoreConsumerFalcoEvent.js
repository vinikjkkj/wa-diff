__d(
  "WamThreadInteractionDataCoreConsumerFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8254"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamThreadInteractionDataCoreConsumerFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamThreadInteractionDataCoreConsumerFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataCoreConsumerFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataCoreConsumerFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_thread_interaction_data_core_consumer",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
