__d(
  "WamMobileConfigInconsistentValueFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8252"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMobileConfigInconsistentValueFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMobileConfigInconsistentValueFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMobileConfigInconsistentValueFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMobileConfigInconsistentValueFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_mobile_config_inconsistent_value",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
