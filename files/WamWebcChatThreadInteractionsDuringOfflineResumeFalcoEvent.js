__d(
  "WamWebcChatThreadInteractionsDuringOfflineResumeFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8119"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef(
          "WamWebcChatThreadInteractionsDuringOfflineResumeFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcChatThreadInteractionsDuringOfflineResumeFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef(
          "WamWebcChatThreadInteractionsDuringOfflineResumeFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_chat_thread_interactions_during_offline_resume",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
