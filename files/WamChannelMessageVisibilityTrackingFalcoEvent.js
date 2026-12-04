__d(
  "WamChannelMessageVisibilityTrackingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8021"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamChannelMessageVisibilityTrackingFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamChannelMessageVisibilityTrackingFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChannelMessageVisibilityTrackingFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChannelMessageVisibilityTrackingFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_channel_message_visibility_tracking",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
