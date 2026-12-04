__d(
  "WamMobileConfigGeneralCasesFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8197"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMobileConfigGeneralCasesFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMobileConfigGeneralCasesFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMobileConfigGeneralCasesFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMobileConfigGeneralCasesFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_mobile_config_general_cases",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
