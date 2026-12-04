__d(
  "WamGroupFmxCardUiInteractionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8179"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupFmxCardUiInteractionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupFmxCardUiInteractionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupFmxCardUiInteractionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupFmxCardUiInteractionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_group_fmx_card_ui_interaction",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
