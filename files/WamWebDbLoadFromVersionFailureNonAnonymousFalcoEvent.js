__d(
  "WamWebDbLoadFromVersionFailureNonAnonymousFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8175"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebDbLoadFromVersionFailureNonAnonymousFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebDbLoadFromVersionFailureNonAnonymousFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebDbLoadFromVersionFailureNonAnonymousFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_db_load_from_version_failure_non_anonymous",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
