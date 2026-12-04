__d(
  "WamGroupSafetyCheckUiInteractionsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8191"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupSafetyCheckUiInteractionsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupSafetyCheckUiInteractionsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSafetyCheckUiInteractionsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSafetyCheckUiInteractionsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_group_safety_check_ui_interactions",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
