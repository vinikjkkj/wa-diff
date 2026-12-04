__d(
  "WamAdvExpectedTsUnavailableFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8186"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamAdvExpectedTsUnavailableFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamAdvExpectedTsUnavailableFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAdvExpectedTsUnavailableFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAdvExpectedTsUnavailableFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_adv_expected_ts_unavailable",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
