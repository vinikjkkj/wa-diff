__d(
  "WamCompanionsContactEventFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8110"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamCompanionsContactEventFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamCompanionsContactEventFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCompanionsContactEventFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCompanionsContactEventFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_companions_contact_event", s, u),
      d = c;
    l.default = d;
  },
  98,
);
