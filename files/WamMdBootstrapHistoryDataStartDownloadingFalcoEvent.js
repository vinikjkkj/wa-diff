__d(
  "WamMdBootstrapHistoryDataStartDownloadingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8207"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdBootstrapHistoryDataStartDownloadingFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapHistoryDataStartDownloadingFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamMdBootstrapHistoryDataStartDownloadingFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_md_bootstrap_history_data_start_downloading",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
