__d(
  "WamMdRetryFromUnknownDeviceFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7944"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdRetryFromUnknownDeviceFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdRetryFromUnknownDeviceFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdRetryFromUnknownDeviceFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdRetryFromUnknownDeviceFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_retry_from_unknown_device",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
