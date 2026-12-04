__d(
  "WamNonMessagePeerDataRequestFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8253"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamNonMessagePeerDataRequestFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamNonMessagePeerDataRequestFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNonMessagePeerDataRequestFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNonMessagePeerDataRequestFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_non_message_peer_data_request",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
