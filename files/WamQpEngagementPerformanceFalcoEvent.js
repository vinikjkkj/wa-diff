__d(
  "WamQpEngagementPerformanceFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7932"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamQpEngagementPerformanceFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamQpEngagementPerformanceFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQpEngagementPerformanceFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamQpEngagementPerformanceFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_qp_engagement_performance",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
