__d(
  "WamUiMessageYourselfActionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8094"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamUiMessageYourselfActionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamUiMessageYourselfActionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUiMessageYourselfActionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUiMessageYourselfActionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_ui_message_yourself_action",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
