__d(
  "WamMdBootstrapAppStateDataDownloadedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8065"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdBootstrapAppStateDataDownloadedFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdBootstrapAppStateDataDownloadedFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapAppStateDataDownloadedFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapAppStateDataDownloadedFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_bootstrap_app_state_data_downloaded",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
