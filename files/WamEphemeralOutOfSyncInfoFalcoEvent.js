__d(
  "WamEphemeralOutOfSyncInfoFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8286"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamEphemeralOutOfSyncInfoFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamEphemeralOutOfSyncInfoFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEphemeralOutOfSyncInfoFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEphemeralOutOfSyncInfoFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_ephemeral_out_of_sync_info",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
