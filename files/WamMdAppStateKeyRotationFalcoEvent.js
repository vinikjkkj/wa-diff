__d(
  "WamMdAppStateKeyRotationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8028"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdAppStateKeyRotationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdAppStateKeyRotationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdAppStateKeyRotationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdAppStateKeyRotationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_app_state_key_rotation",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
