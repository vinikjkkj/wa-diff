__d(
  "WamNonMessagePeerDataMediaUploadFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8355"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamNonMessagePeerDataMediaUploadFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamNonMessagePeerDataMediaUploadFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNonMessagePeerDataMediaUploadFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNonMessagePeerDataMediaUploadFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_non_message_peer_data_media_upload",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
