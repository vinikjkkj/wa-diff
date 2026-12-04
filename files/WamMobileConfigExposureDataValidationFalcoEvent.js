__d(
  "WamMobileConfigExposureDataValidationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8151"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMobileConfigExposureDataValidationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMobileConfigExposureDataValidationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMobileConfigExposureDataValidationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMobileConfigExposureDataValidationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_mobile_config_exposure_data_validation",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
