__d(
  "WamEditMessageSendFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8237"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamEditMessageSendFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamEditMessageSendFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEditMessageSendFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEditMessageSendFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_edit_message_send", s, u),
      d = c;
    l.default = d;
  },
  98,
);
