__d(
  "WamGroupSuspiciousChatUiInteractionsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7953"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupSuspiciousChatUiInteractionsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupSuspiciousChatUiInteractionsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSuspiciousChatUiInteractionsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSuspiciousChatUiInteractionsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_group_suspicious_chat_ui_interactions",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
