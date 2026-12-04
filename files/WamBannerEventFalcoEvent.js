__d(
  "WamBannerEventFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8041"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamBannerEventFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamBannerEventFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBannerEventFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBannerEventFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_banner_event", s, u),
      d = c;
    l.default = d;
  },
  98,
);
