__d(
  "WamFsApiSignupFlowFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8336"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamFsApiSignupFlowFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamFsApiSignupFlowFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamFsApiSignupFlowFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamFsApiSignupFlowFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_fs_api_signup_flow", s, u),
      d = c;
    l.default = d;
  },
  98,
);
