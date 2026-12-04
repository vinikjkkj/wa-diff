__d(
  "WamOrderDetailsActionsSmbFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8129"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamOrderDetailsActionsSmbFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamOrderDetailsActionsSmbFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamOrderDetailsActionsSmbFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamOrderDetailsActionsSmbFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_order_details_actions_smb",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
