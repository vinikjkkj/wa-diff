__d(
  "WamMdBootstrapAppStateCriticalDataProcessingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8376"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdBootstrapAppStateCriticalDataProcessingFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapAppStateCriticalDataProcessingFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamMdBootstrapAppStateCriticalDataProcessingFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_md_bootstrap_app_state_critical_data_processing",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
