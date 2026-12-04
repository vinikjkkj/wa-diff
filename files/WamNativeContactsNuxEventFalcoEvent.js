__d(
  "WamNativeContactsNuxEventFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8152"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamNativeContactsNuxEventFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamNativeContactsNuxEventFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNativeContactsNuxEventFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNativeContactsNuxEventFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_native_contacts_nux_event",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
