__d(
  "WamPrivacyTipActionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8278"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPrivacyTipActionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPrivacyTipActionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPrivacyTipActionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPrivacyTipActionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_privacy_tip_action", s, u),
      d = c;
    l.default = d;
  },
  98,
);
