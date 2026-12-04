__d(
  "WamMdBootstrapDataAppliedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7996"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdBootstrapDataAppliedFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdBootstrapDataAppliedFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapDataAppliedFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdBootstrapDataAppliedFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_bootstrap_data_applied",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
