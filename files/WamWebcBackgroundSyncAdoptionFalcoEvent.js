__d(
  "WamWebcBackgroundSyncAdoptionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8272"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcBackgroundSyncAdoptionFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcBackgroundSyncAdoptionFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcBackgroundSyncAdoptionFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_background_sync_adoption",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
