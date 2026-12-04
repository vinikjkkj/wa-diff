__d(
  "WamBizAiHandoffNotificationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8121"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamBizAiHandoffNotificationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamBizAiHandoffNotificationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBizAiHandoffNotificationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBizAiHandoffNotificationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_biz_ai_handoff_notification",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
