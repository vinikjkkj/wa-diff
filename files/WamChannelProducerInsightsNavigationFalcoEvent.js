__d(
  "WamChannelProducerInsightsNavigationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7974"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamChannelProducerInsightsNavigationFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamChannelProducerInsightsNavigationFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChannelProducerInsightsNavigationFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamChannelProducerInsightsNavigationFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_channel_producer_insights_navigation",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
