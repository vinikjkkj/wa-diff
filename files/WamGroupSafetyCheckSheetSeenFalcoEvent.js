__d(
  "WamGroupSafetyCheckSheetSeenFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8311"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupSafetyCheckSheetSeenFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupSafetyCheckSheetSeenFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSafetyCheckSheetSeenFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSafetyCheckSheetSeenFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_group_safety_check_sheet_seen",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
