__d(
  "WamEphemeralSyncResponseSendFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8073"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamEphemeralSyncResponseSendFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamEphemeralSyncResponseSendFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEphemeralSyncResponseSendFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEphemeralSyncResponseSendFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_ephemeral_sync_response_send",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
