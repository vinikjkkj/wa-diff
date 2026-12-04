__d(
  "WamInvalidMacIncomingMutationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8250"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamInvalidMacIncomingMutationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamInvalidMacIncomingMutationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamInvalidMacIncomingMutationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamInvalidMacIncomingMutationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_invalid_mac_incoming_mutation",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
