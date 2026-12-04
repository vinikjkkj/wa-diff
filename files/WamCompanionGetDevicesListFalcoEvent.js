__d(
  "WamCompanionGetDevicesListFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8216"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamCompanionGetDevicesListFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamCompanionGetDevicesListFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCompanionGetDevicesListFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCompanionGetDevicesListFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_companion_get_devices_list",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
