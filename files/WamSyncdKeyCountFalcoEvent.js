__d(
  "WamSyncdKeyCountFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7935"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSyncdKeyCountFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSyncdKeyCountFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSyncdKeyCountFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSyncdKeyCountFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_syncd_key_count", s, u),
      d = c;
    l.default = d;
  },
  98,
);
