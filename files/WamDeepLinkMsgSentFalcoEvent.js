__d(
  "WamDeepLinkMsgSentFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8062"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamDeepLinkMsgSentFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamDeepLinkMsgSentFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDeepLinkMsgSentFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDeepLinkMsgSentFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_deep_link_msg_sent", s, u),
      d = c;
    l.default = d;
  },
  98,
);
