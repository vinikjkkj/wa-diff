__d(
  "WamWindowsDefaultProtocolActivationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9136"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWindowsDefaultProtocolActivationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWindowsDefaultProtocolActivationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWindowsDefaultProtocolActivationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWindowsDefaultProtocolActivationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_windows_default_protocol_activation",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
