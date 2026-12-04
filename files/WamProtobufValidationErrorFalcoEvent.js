__d(
  "WamProtobufValidationErrorFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9104"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamProtobufValidationErrorFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamProtobufValidationErrorFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamProtobufValidationErrorFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamProtobufValidationErrorFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_protobuf_validation_error",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
