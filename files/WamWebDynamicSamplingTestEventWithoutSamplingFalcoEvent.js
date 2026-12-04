__d(
  "WamWebDynamicSamplingTestEventWithoutSamplingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9159"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebDynamicSamplingTestEventWithoutSamplingFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebDynamicSamplingTestEventWithoutSamplingFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebDynamicSamplingTestEventWithoutSamplingFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_dynamic_sampling_test_event_without_sampling",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
