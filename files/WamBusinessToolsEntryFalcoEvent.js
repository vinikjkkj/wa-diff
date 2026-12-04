__d(
  "WamBusinessToolsEntryFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7875"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamBusinessToolsEntryFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamBusinessToolsEntryFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBusinessToolsEntryFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBusinessToolsEntryFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_business_tools_entry", s, u),
      d = c;
    l.default = d;
  },
  98,
);
