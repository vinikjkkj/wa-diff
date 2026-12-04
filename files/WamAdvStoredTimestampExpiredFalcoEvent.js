__d(
  "WamAdvStoredTimestampExpiredFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7993"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamAdvStoredTimestampExpiredFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamAdvStoredTimestampExpiredFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAdvStoredTimestampExpiredFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAdvStoredTimestampExpiredFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_adv_stored_timestamp_expired",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
