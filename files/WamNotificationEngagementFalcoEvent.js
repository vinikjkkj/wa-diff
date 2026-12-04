__d(
  "WamNotificationEngagementFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8153"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamNotificationEngagementFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamNotificationEngagementFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNotificationEngagementFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNotificationEngagementFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_notification_engagement", s, u),
      d = c;
    l.default = d;
  },
  98,
);
