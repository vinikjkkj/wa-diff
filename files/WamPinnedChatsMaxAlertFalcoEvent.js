__d(
  "WamPinnedChatsMaxAlertFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7946"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPinnedChatsMaxAlertFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPinnedChatsMaxAlertFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPinnedChatsMaxAlertFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPinnedChatsMaxAlertFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_pinned_chats_max_alert", s, u),
      d = c;
    l.default = d;
  },
  98,
);
