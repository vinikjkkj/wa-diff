__d(
  "WamSmbListEventFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8115"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSmbListEventFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSmbListEventFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbListEventFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSmbListEventFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_smb_list_event", s, u),
      d = c;
    l.default = d;
  },
  98,
);
