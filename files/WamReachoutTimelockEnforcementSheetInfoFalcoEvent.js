__d(
  "WamReachoutTimelockEnforcementSheetInfoFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8014"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamReachoutTimelockEnforcementSheetInfoFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamReachoutTimelockEnforcementSheetInfoFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamReachoutTimelockEnforcementSheetInfoFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamReachoutTimelockEnforcementSheetInfoFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_reachout_timelock_enforcement_sheet_info",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
