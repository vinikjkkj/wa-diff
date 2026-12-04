__d(
  "WamAdvListTimestampInvalidFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8005"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamAdvListTimestampInvalidFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamAdvListTimestampInvalidFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAdvListTimestampInvalidFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAdvListTimestampInvalidFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_adv_list_timestamp_invalid",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
