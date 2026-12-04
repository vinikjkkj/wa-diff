__d(
  "WamManageAdsEntryPointImpressionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7928"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamManageAdsEntryPointImpressionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamManageAdsEntryPointImpressionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamManageAdsEntryPointImpressionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamManageAdsEntryPointImpressionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_manage_ads_entry_point_impression",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
