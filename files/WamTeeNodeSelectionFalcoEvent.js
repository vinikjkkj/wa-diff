__d(
  "WamTeeNodeSelectionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9151"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamTeeNodeSelectionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamTeeNodeSelectionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTeeNodeSelectionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTeeNodeSelectionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_tee_node_selection", s, u),
      d = c;
    l.default = d;
  },
  98,
);
