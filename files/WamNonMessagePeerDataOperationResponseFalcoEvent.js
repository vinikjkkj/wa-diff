__d(
  "WamNonMessagePeerDataOperationResponseFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8220"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamNonMessagePeerDataOperationResponseFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamNonMessagePeerDataOperationResponseFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNonMessagePeerDataOperationResponseFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNonMessagePeerDataOperationResponseFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_non_message_peer_data_operation_response",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
