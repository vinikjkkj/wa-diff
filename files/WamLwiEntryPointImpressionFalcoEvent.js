__d(
  "WamLwiEntryPointImpressionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8375"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamLwiEntryPointImpressionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamLwiEntryPointImpressionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLwiEntryPointImpressionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLwiEntryPointImpressionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_lwi_entry_point_impression",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
