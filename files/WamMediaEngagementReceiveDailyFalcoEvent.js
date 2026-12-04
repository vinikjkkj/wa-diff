__d(
  "WamMediaEngagementReceiveDailyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8377"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMediaEngagementReceiveDailyFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMediaEngagementReceiveDailyFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMediaEngagementReceiveDailyFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMediaEngagementReceiveDailyFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_media_engagement_receive_daily",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
