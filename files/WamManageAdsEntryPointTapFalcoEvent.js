__d(
  "WamManageAdsEntryPointTapFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8227"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamManageAdsEntryPointTapFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamManageAdsEntryPointTapFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamManageAdsEntryPointTapFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamManageAdsEntryPointTapFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_manage_ads_entry_point_tap",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
