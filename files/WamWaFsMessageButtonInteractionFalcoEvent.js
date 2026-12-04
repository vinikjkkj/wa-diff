__d(
  "WamWaFsMessageButtonInteractionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7892"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWaFsMessageButtonInteractionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWaFsMessageButtonInteractionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaFsMessageButtonInteractionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaFsMessageButtonInteractionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_wa_fs_message_button_interaction",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
