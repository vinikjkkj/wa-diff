__d(
  "WamMdBootstrapHistoryDataReceivedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7877"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdBootstrapHistoryDataReceivedFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdBootstrapHistoryDataReceivedFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapHistoryDataReceivedFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapHistoryDataReceivedFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_bootstrap_history_data_received",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
