__d(
  "WamWebDynamicSamplingTestEventWithSamplingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9166"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebDynamicSamplingTestEventWithSamplingFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebDynamicSamplingTestEventWithSamplingFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebDynamicSamplingTestEventWithSamplingFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_dynamic_sampling_test_event_with_sampling",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
