__d(
  "WamReportingTokenValidationFailureFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7908"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamReportingTokenValidationFailureFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamReportingTokenValidationFailureFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamReportingTokenValidationFailureFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamReportingTokenValidationFailureFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_reporting_token_validation_failure",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
