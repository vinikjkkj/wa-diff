__d(
  "WamChannelDiscoveryVisibilityTrackingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8259"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamChannelDiscoveryVisibilityTrackingFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamChannelDiscoveryVisibilityTrackingFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChannelDiscoveryVisibilityTrackingFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChannelDiscoveryVisibilityTrackingFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_channel_discovery_visibility_tracking",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
