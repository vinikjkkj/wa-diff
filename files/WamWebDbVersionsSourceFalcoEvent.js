__d(
  "WamWebDbVersionsSourceFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("7893"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebDbVersionsSourceFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebDbVersionsSourceFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebDbVersionsSourceFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create("wam_web_db_versions_source", e, s),
      c = u;
    l.default = c;
  },
  98,
);
