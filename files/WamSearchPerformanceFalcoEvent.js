__d(
  "WamSearchPerformanceFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("7889"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "WamSearchPerformanceFalcoEvent",
        ),
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSearchPerformanceFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSearchPerformanceFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("wam_search_performance", e, s),
      c = u;
    l.default = c;
  },
  98,
);
