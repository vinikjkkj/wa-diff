__d(
  "WamWebDbVersionNonAnonymousFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8140"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebDbVersionNonAnonymousFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebDbVersionNonAnonymousFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebDbVersionNonAnonymousFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_db_version_non_anonymous",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
