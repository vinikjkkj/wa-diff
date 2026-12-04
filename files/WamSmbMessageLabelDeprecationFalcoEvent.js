__d(
  "WamSmbMessageLabelDeprecationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8266"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSmbMessageLabelDeprecationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSmbMessageLabelDeprecationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbMessageLabelDeprecationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbMessageLabelDeprecationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_smb_message_label_deprecation",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
