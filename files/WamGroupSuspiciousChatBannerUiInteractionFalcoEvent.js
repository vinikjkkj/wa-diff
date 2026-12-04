__d(
  "WamGroupSuspiciousChatBannerUiInteractionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7979"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupSuspiciousChatBannerUiInteractionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupSuspiciousChatBannerUiInteractionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSuspiciousChatBannerUiInteractionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSuspiciousChatBannerUiInteractionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_group_suspicious_chat_banner_ui_interaction",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
