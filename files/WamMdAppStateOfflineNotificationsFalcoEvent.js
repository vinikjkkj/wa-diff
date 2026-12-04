__d(
  "WamMdAppStateOfflineNotificationsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8342"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdAppStateOfflineNotificationsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdAppStateOfflineNotificationsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdAppStateOfflineNotificationsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdAppStateOfflineNotificationsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_app_state_offline_notifications",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
