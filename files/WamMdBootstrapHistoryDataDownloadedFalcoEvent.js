__d(
  "WamMdBootstrapHistoryDataDownloadedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7981"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdBootstrapHistoryDataDownloadedFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdBootstrapHistoryDataDownloadedFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapHistoryDataDownloadedFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapHistoryDataDownloadedFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_bootstrap_history_data_downloaded",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
