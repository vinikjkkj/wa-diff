__d(
  "WamEphemeralSyncResponseReceiveFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8023"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamEphemeralSyncResponseReceiveFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamEphemeralSyncResponseReceiveFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEphemeralSyncResponseReceiveFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamEphemeralSyncResponseReceiveFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_ephemeral_sync_response_receive",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
