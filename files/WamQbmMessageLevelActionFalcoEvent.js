__d(
  "WamQbmMessageLevelActionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9118"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamQbmMessageLevelActionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamQbmMessageLevelActionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmMessageLevelActionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQbmMessageLevelActionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_qbm_message_level_action", s, u),
      d = c;
    l.default = d;
  },
  98,
);
