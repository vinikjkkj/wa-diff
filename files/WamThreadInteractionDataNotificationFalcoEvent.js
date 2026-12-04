__d(
  "WamThreadInteractionDataNotificationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8106"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamThreadInteractionDataNotificationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamThreadInteractionDataNotificationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataNotificationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataNotificationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_thread_interaction_data_notification",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
