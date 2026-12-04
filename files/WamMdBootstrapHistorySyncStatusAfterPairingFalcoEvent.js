__d(
  "WamMdBootstrapHistorySyncStatusAfterPairingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8169"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdBootstrapHistorySyncStatusAfterPairingFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdBootstrapHistorySyncStatusAfterPairingFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapHistorySyncStatusAfterPairingFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapHistorySyncStatusAfterPairingFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_bootstrap_history_sync_status_after_pairing",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
