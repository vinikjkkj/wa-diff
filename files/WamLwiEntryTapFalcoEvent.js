__d(
  "WamLwiEntryTapFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8300"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamLwiEntryTapFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamLwiEntryTapFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLwiEntryTapFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamLwiEntryTapFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_lwi_entry_tap", s, u),
      d = c;
    l.default = d;
  },
  98,
);
