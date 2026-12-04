__d(
  "WamMdLinkedDevicesWindowsXdrFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7886"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdLinkedDevicesWindowsXdrFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdLinkedDevicesWindowsXdrFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdLinkedDevicesWindowsXdrFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdLinkedDevicesWindowsXdrFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_linked_devices_windows_xdr",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
