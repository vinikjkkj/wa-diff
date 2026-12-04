__d(
  "WamSearchTheWebFunnelFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8230"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSearchTheWebFunnelFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSearchTheWebFunnelFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSearchTheWebFunnelFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSearchTheWebFunnelFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_search_the_web_funnel", s, u),
      d = c;
    l.default = d;
  },
  98,
);
