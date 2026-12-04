__d(
  "WamWebcOfflineNotificationProcessFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8016"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcOfflineNotificationProcessFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcOfflineNotificationProcessFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcOfflineNotificationProcessFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_webc_offline_notification_process",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
