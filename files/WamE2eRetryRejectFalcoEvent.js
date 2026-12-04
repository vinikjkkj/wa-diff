__d(
  "WamE2eRetryRejectFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8188"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamE2eRetryRejectFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamE2eRetryRejectFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamE2eRetryRejectFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamE2eRetryRejectFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_e2e_retry_reject", s, u),
      d = c;
    l.default = d;
  },
  98,
);
