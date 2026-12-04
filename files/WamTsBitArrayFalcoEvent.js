__d(
  "WamTsBitArrayFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8137"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamTsBitArrayFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamTsBitArrayFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTsBitArrayFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamTsBitArrayFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_ts_bit_array", s, u),
      d = c;
    l.default = d;
  },
  98,
);
